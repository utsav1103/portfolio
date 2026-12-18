"use client";
import {
  useState,
  useEffect,
  useRef,
  useMemo,
  Component,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";
import { Pause, Play } from "lucide-react";
import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "framer-motion";
import { makeKnot, paint, type RendererProps } from "@/lib/knot";
const GpuKnot = dynamic(() => import("./webgl-knot"), { ssr: false });
class FallbackBoundary extends Component<{
  children: ReactNode;
  onFail: () => void;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function FlatKnot({ knot, dark, playing, pointer, clock }: RendererProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!,
      ctx = node.getContext("2d");
    if (!ctx) return;
    let id = 0,
      last = 0;
    function draw() {
      if (ctx) paint(ctx, knot, dark, clock.current, pointer.current);
    }
    const observer = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 2);
      node.width = Math.round(node.clientWidth * dpr);
      node.height = Math.round(node.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    observer.observe(node);
    function frame(now: number) {
      if (now - last >= 48) {
        clock.current += Math.min((now - last) / 1000, 0.065);
        last = now;
        draw();
      }
      id = requestAnimationFrame(frame);
    }
    draw();
    if (playing) id = requestAnimationFrame(frame);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, [playing, dark, knot, clock, pointer]);
  return <canvas aria-hidden="true" ref={canvas} />;
}
function Scene({ playing }: { playing: boolean }) {
  const pointer = useRef({ x: 0, y: 0 }),
    clock = useRef(0);
  const { resolvedTheme } = useTheme();
  const [gpu, setGpu] = useState(false),
    [ready, setReady] = useState(false);
  const knot = useMemo(makeKnot, []);
  useEffect(() => {
    const context = document.createElement("canvas").getContext("webgl2");
    if (context) {
      setGpu(true);
      context.getExtension("WEBGL_lose_context")?.loseContext();
    }
  }, []);
  const props = {
    dark: resolvedTheme !== "light",
    playing,
    pointer,
    knot,
    clock,
  };
  return (
    <div
      className="scene"
      aria-hidden="true"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const r = e.currentTarget.getBoundingClientRect();
          pointer.current = {
            x: (e.clientX - r.left) / r.width - 0.5,
            y: (e.clientY - r.top) / r.height - 0.5,
          };
        }
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      {(!ready || !gpu) && <FlatKnot {...props} playing={playing && !gpu} />}
      {gpu && (
        <FallbackBoundary onFail={() => setGpu(false)}>
          <GpuKnot
            {...props}
            onReady={() => setReady(true)}
            onLost={() => setGpu(false)}
          />
        </FallbackBoundary>
      )}
    </div>
  );
}
export function Sculpture() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const [mounted, mount] = useState(false),
    [playing, play] = useState(false);
  useEffect(() => {
    mount(true);
    play(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [reduced]);
  const label = playing ? "Pause animation" : "Play animation";
  return (
    <div ref={ref} className="art">
      {mounted && <Scene playing={visible && playing} />}
      <button
        id="motion"
        title={label}
        aria-label={label}
        onClick={() => play(!playing)}
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </div>
  );
}
