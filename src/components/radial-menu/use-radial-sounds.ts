"use client";

import { useCallback, useEffect, useRef } from "react";

export function useRadialSounds() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const confettiBufferRef = useRef<AudioBuffer | null>(null);
  const chargeOscRef = useRef<OscillatorNode | null>(null);
  const chargeGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const loadSound = async () => {
      try {
        const AudioContextConstructor = window.AudioContext
          || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioContextConstructor) return;

        const context = new AudioContextConstructor();
        audioContextRef.current = context;
        const response = await fetch("/assets/sounds/vine-boom.mp3");
        confettiBufferRef.current = await context.decodeAudioData(await response.arrayBuffer());
      } catch (error) {
        console.error("Failed to load radial menu sound", error);
      }
    };

    void loadSound();
    return () => { void audioContextRef.current?.close(); };
  }, []);

  const getContext = useCallback(() => {
    if (audioContextRef.current?.state === "suspended") {
      void audioContextRef.current.resume().catch(() => {});
    }
    return audioContextRef.current;
  }, []);

  const playConfettiSound = useCallback((intensity = 0.5) => {
    try {
      const context = getContext();
      const buffer = confettiBufferRef.current;
      if (!context || !buffer) return;

      const source = context.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = 1.2 - intensity * 0.4;
      source.detune.value = Math.random() * 100 - 50;

      const gain = context.createGain();
      gain.gain.value = 0.15 + intensity * 0.5;
      source.connect(gain);
      gain.connect(context.destination);
      source.start(0);
    } catch (error) {
      console.error(error);
    }
  }, [getContext]);

  const startChargeTone = useCallback(() => {
    try {
      const context = getContext();
      if (!context || chargeOscRef.current) return;

      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = 200;
      const gain = context.createGain();
      gain.gain.value = 0;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      chargeOscRef.current = oscillator;
      chargeGainRef.current = gain;
    } catch (error) {
      console.error(error);
    }
  }, [getContext]);

  const updateChargeTone = useCallback((intensity: number) => {
    if (!chargeOscRef.current || !chargeGainRef.current) return;
    chargeOscRef.current.frequency.value = 200 + intensity * 600;
    chargeGainRef.current.gain.value = intensity * 0.06;
  }, []);

  const stopChargeTone = useCallback(() => {
    try {
      chargeOscRef.current?.stop();
    } catch {
      // The oscillator may already have stopped.
    }
    chargeOscRef.current = null;
    chargeGainRef.current = null;
  }, []);

  return { playConfettiSound, startChargeTone, updateChargeTone, stopChargeTone };
}
