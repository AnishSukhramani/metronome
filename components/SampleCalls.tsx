"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { calls, languages, recordings, voices, type Call, type Language, type Voice } from "@/lib/calls";
import { VoiceBlob } from "./VoiceBlob";
import styles from "./SampleCalls.module.css";

type Choice = { call: string; language: Language; voice: Voice };
type Phase = "idle" | "playing" | "paused" | "ended" | "failed";
type Timeline = { lines: [start: number, end: number][]; end: number; loud: (t: number) => number };

const nameOf = (c: Choice) => `${c.call}-${c.language}-${c.voice}`;
const callOf = (c: Choice): Call => calls.find((x) => x.id === c.call)!;
const FADE = 18; // px at the edges of the words where they fade out
const exists = (c: Choice) => recordings.includes(nameOf(c));
const choices = calls.flatMap((c) => languages.flatMap((l) => voices.map((v) => ({ call: c.id, language: l.id, voice: v.id })))).filter(exists);
const shownCalls = calls.filter((c) => choices.some((x) => x.call === c.id));
const shownVoices = voices.filter((v) => choices.some((x) => x.voice === v.id));
const choosesVoice = shownVoices.length > 1;

/* A recording's .json: { "lines": [[start, end], …], "end": seconds, "level": "0379…" }, one digit for every 1/20 second.
   The level holds the agent's voice only, so the blob never moves for the caller. */
async function recorded(name: string): Promise<Timeline> {
  const reply = await fetch(`/calls/${name}.json`);
  if (!reply.ok) throw new Error(name);
  const data: { lines: [number, number][]; end: number; level: string } = await reply.json();
  return { lines: data.lines, end: data.end, loud: (t) => Number(data.level[Math.floor(t * 20)] ?? 0) / 9 };
}

export function SampleCalls({ heading }: { heading: React.ReactNode }) {
  const [choice, setChoice] = useState<Choice>({ call: "factory", language: "en", voice: "female" });
  const [phase, setPhase] = useState<Phase>("idle");
  const [spot, setSpot] = useState({ line: -1, words: 0 });
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const level = useRef(0);
  const player = useRef({ name: "", audio: null as HTMLAudioElement | null, timeline: null as Timeline | null });

  const call = callOf(choice);
  const lines = call.lines[choice.language];
  const playing = phase === "playing";

  const pause = useCallback(() => {
    player.current.audio?.pause();
    level.current = 0;
    setPhase((now) => (now === "playing" ? "paused" : now));
  }, []);

  const begin = (next: Choice, resume: boolean) => {
    const p = player.current;
    const name = nameOf(next);
    if (!resume) {
      p.audio?.pause();
      p.name = name;
      p.timeline = null;
      setSpot({ line: -1, words: 0 });
    }
    level.current = 0;
    setPhase("playing");
    const fail = () => { if (p.name === name) { p.audio?.pause(); level.current = 0; setPhase("failed"); } };
    p.audio ??= new Audio();
    if (!resume) {
      p.audio.src = `/calls/${name}.mp3`;
      recorded(name).then((timeline) => { if (p.name === name) p.timeline = timeline; }, fail);
    }
    p.audio.play().catch((e: Error) => { if (e.name !== "AbortError") fail(); });
  };

  const choose = (part: Partial<Choice>) => {
    const wanted = { ...choice, ...part };
    const next = exists(wanted) ? wanted : choices.find((c) => c.call === wanted.call)!; // not recorded in this language yet
    if (nameOf(next) === nameOf(choice)) return;
    setChoice(next);
    if (playing) return begin(next, false); // changing something mid-call starts the new call
    player.current.audio?.pause();
    setPhase("idle");
    setSpot({ line: -1, words: 0 });
  };

  // follow the call: which line, how many words, how loud
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const p = player.current;
      if (p.timeline) {
        const t = p.audio!.currentTime;
        if (t >= p.timeline.end || p.audio?.ended) {
          level.current = 0;
          setPhase("ended");
          return;
        }
        level.current = p.timeline.loud(t);
        const line = p.timeline.lines.findLastIndex(([start]) => t >= start);
        if (line >= 0) {
          const [start, end] = p.timeline.lines[line];
          const words = Math.ceil(Math.min(1, (t - start) / (end - start)) * lines[line].text.split(" ").length);
          setSpot((s) => (s.line === line && s.words === words ? s : { line, words }));
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, lines]);

  // stop when the visitor scrolls away
  useEffect(() => {
    if (!playing || !root.current) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) pause(); });
    const box = root.current;
    io.observe(box);
    box.addEventListener("covered", pause); // the first screen has come back over it
    return () => { io.disconnect(); box.removeEventListener("covered", pause); };
  }, [playing, pause]);

  useEffect(() => () => player.current.audio?.pause(), []);

  // phone: the chosen business sits in the middle of the strip, and swiping another one there chooses it
  const settled = useRef(false);
  useEffect(() => {
    const box = strip.current;
    const on = box?.querySelector<HTMLElement>("label:has(:checked)");
    if (!box || !on) return;
    box.scrollTo({ left: on.offsetLeft + on.offsetWidth / 2 - box.clientWidth / 2, behavior: settled.current ? "smooth" : "instant" });
    settled.current = true;
  }, [choice.call]);
  const timer = useRef(0);
  const swiped = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const box = strip.current;
      if (!box || box.scrollWidth <= box.clientWidth + 1) return;
      const middle = box.scrollLeft + box.clientWidth / 2;
      const gaps = [...box.querySelectorAll("label")].map((l) => Math.abs(l.offsetLeft + l.offsetWidth / 2 - middle));
      choose({ call: shownCalls[gaps.indexOf(Math.min(...gaps))].id });
    }, 140);
  };

  const language = languages.find((l) => l.id === choice.language)!;
  const spoken = choosesVoice ? `${language.name}, ${choice.voice} voice` : language.name;
  // the words move up like a chat: the line being spoken stays in the middle of a fixed window, older ones fade out above it
  const view = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = view.current, chat = flow.current;
    if (!box || !chat) return;
    const line = chat.children[Math.max(0, spot.line)] as HTMLElement;
    let middle = line.offsetTop + line.offsetHeight / 2;
    const spare = line.offsetHeight + FADE * 2 - box.clientHeight;
    if (spare > 0) { // taller than the window: follow the word being spoken
      const word = line.children[Math.max(0, spot.words - 1)] as HTMLElement;
      middle += Math.min(spare, Math.max(-spare, word.offsetTop + word.offsetHeight / 2 - middle));
    }
    const shift = box.clientHeight / 2 - middle;
    chat.style.transform = `translateY(${shift}px)`;
    [...chat.children].forEach((p, i) => { (p as HTMLElement).style.opacity = i < spot.line && (p as HTMLElement).offsetTop + shift < 0 ? "0" : ""; }); // no half-cut lines
  }, [spot, lines]);
  const age = (i: number) => (i > spot.line ? "next" : i === spot.line ? "now" : i === spot.line - 1 ? "last" : "old");
  const press = <><span className={styles.touch}>Tap</span><span className={styles.mouse}>Click</span></>;

  return (
    <section ref={root} id="listen" className={styles.listen} data-phase={phase}>
      <div className={styles.head}>{heading}</div>

      <div className={styles.now} aria-hidden={!playing}>
        <p className={styles.nowName}>{call.business}</p>
        <p>{spoken}</p>
      </div>

      <div className={styles.business}>
        <Options name="business" title="Business" tall box={strip} onScroll={swiped} value={choice.call}
          options={shownCalls.map((c) => ({ id: c.id, label: c.name }))} onPick={(id) => choose({ call: id })} />
      </div>

      <button type="button" className={styles.circle} onClick={() => (playing ? pause() : begin(choice, phase === "paused"))}
        aria-label={playing ? "Pause the sample call" : `Play the ${call.name.toLowerCase()} call in ${spoken}`}>
        <VoiceBlob level={level} />
      </button>

      <p className={styles.status} role="status">
        <span key={phase}>
        {phase === "idle" && <>{press} the circle to listen</>}
        {phase === "playing" && <>{press} the circle to pause</>}
        {phase === "paused" && <>{press} the circle to continue</>}
        {phase === "ended" && <><b>{call.end}</b> {press} to hear it again.</>}
        {phase === "failed" && <>This call didn’t load. {press} to try again.</>}
        </span>
      </p>

      <div className={styles.settings}>
        <Options name="language" title="Language" tall value={choice.language} options={languages.filter((l) => choices.some((c) => c.call === choice.call && c.language === l.id))} onPick={(id) => choose({ language: id as Language })} />
        {choosesVoice && <Options name="voice" title="Voice" value={choice.voice} options={shownVoices} onPick={(id) => choose({ voice: id as Voice })} />}
      </div>

      <div ref={view} className={styles.captions} lang={choice.language} aria-hidden={!playing}>
        <div ref={flow} key={nameOf(choice)} className={styles.flow}>
          {lines.map((l, i) => (
            <p key={i} className={l.agent ? styles.agent : styles.caller} data-age={age(i)}>
              {l.text.split(" ").map((word, k) => <span key={k} className={i === spot.line && k >= spot.words ? styles.later : undefined}>{word} </span>)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

type OptionsProps = {
  name: string;
  title: string;
  tall?: boolean; // a list on a computer instead of a row
  value: string;
  options: { id: string; label: string }[];
  onPick: (id: string) => void;
  box?: React.Ref<HTMLDivElement>;
  onScroll?: () => void;
};

function Options({ name, title, tall, value, options, onPick, box, onScroll }: OptionsProps) {
  return (
    <>
      <p id={`pick-${name}`} className={styles.title}>{title}</p>
      <div ref={box} role="radiogroup" aria-labelledby={`pick-${name}`} className={`${styles.track} ${tall ? styles.tall : ""}`} onScroll={onScroll}>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} checked={o.id === value} onChange={() => onPick(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </>
  );
}
