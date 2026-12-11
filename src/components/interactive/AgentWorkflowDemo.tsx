import React, { useEffect, useRef, useState } from 'react';
import { Bot, CheckCircle2, FileText, Play, RotateCcw, Sparkles, Wrench } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const WORKFLOW_STEPS = [
  { id: 'input', label: 'Document Input', icon: FileText },
  { id: 'agent', label: 'AI Agent', icon: Bot },
  { id: 'tools', label: 'Tool Selection', icon: Wrench },
  { id: 'extract', label: 'Information Extraction', icon: Sparkles },
  { id: 'output', label: 'Structured Output', icon: CheckCircle2 },
] as const;

const SAMPLE_DOCUMENT = `Subject: Deployment Pipeline Delay — Build #418
From: Engineering Operations
Date: 2026-06-14
Body: Staging deployment for the ticketing service paused due to a Redis connection timeout on port 6379. Action required: verify VPC security group rules and retry health check.`;

const EXTRACTED_FIELDS = [
  { key: 'Category', value: 'Infrastructure / Deployment' },
  { key: 'Priority', value: 'High' },
  { key: 'Affected Service', value: 'Ticketing Service (Staging)' },
  { key: 'Root Signal', value: 'Redis connection timeout (port 6379)' },
  { key: 'Suggested Action', value: 'Verify VPC security group rules & retry health check' },
];

export const AgentWorkflowDemo: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const runDemo = () => {
    clearTimers();
    setIsComplete(false);
    setIsRunning(true);
    setActiveStep(0);

    const stepDelay = reducedMotion ? 120 : 520;

    WORKFLOW_STEPS.forEach((_, index) => {
      if (index === 0) return;
      const timer = window.setTimeout(() => {
        setActiveStep(index);
        if (index === WORKFLOW_STEPS.length - 1) {
          setIsRunning(false);
          setIsComplete(true);
        }
      }, index * stepDelay);
      timersRef.current.push(timer);
    });
  };

  return (
    <div className="rounded-2xl border border-[#818CF8]/30 bg-[#111120]/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="inline-block rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
            Illustrative Workflow Demonstration · Local Simulation
          </span>
          <h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-2">
            Agentic Document-Processing Pipeline
          </h3>
        </div>

        <button
          type="button"
          onClick={runDemo}
          disabled={isRunning}
          className="inline-flex items-center gap-2 rounded-full bg-[#818CF8] px-5 py-2.5 font-display text-sm font-semibold text-[#080810] transition hover:bg-[#A5B4FC] disabled:opacity-60 disabled:cursor-wait"
        >
          {isComplete ? (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Replay Demo</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{isRunning ? 'Running...' : 'Run Demo'}</span>
            </>
          )}
        </button>
      </div>

      {/* Pipeline Steps */}
      <ol
        aria-label="Workflow stages"
        className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 mb-6"
      >
        {WORKFLOW_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isCurrent = activeStep === index;
          const isDone = activeStep > index || isComplete;
          return (
            <li
              key={step.id}
              className={`flex items-center sm:flex-col sm:text-center gap-2.5 rounded-xl border p-3 transition-all ${
                isCurrent
                  ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-[#F8FAFC] shadow-[0_0_18px_rgba(34,211,238,0.2)]'
                  : isDone
                  ? 'border-[#34D399]/40 bg-[#34D399]/10 text-[#F8FAFC]'
                  : 'border-white/10 bg-[#080810]/60 text-[#A1A1AA]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs leading-tight">{step.label}</span>
            </li>
          );
        })}
      </ol>

      {/* Deterministic Input & Output Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" aria-live="polite">
        {/* Sample Document */}
        <div className="rounded-xl border border-white/10 bg-[#080810]/80 p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-2">
            1. Sample Document Input
          </div>
          {activeStep >= 0 ? (
            <pre className="whitespace-pre-wrap font-mono text-xs text-[#C4B5FD] leading-relaxed">
              {SAMPLE_DOCUMENT}
            </pre>
          ) : (
            <p className="text-sm text-[#A1A1AA]">
              Click <strong className="text-[#F8FAFC]">Run Demo</strong> to feed a sample operational message into the simulated agent pipeline.
            </p>
          )}
        </div>

        {/* Structured Extraction */}
        <div className="rounded-xl border border-white/10 bg-[#080810]/80 p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-2">
            2. Extracted Fields &amp; Structured Summary
          </div>
          {activeStep >= 3 || isComplete ? (
            <div className="space-y-2">
              <dl className="space-y-1.5">
                {EXTRACTED_FIELDS.map((field) => (
                  <div
                    key={field.key}
                    className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-white/5 pb-1.5 text-xs"
                  >
                    <dt className="font-mono text-[#A1A1AA]">{field.key}</dt>
                    <dd className="text-[#F8FAFC] font-medium sm:text-right">{field.value}</dd>
                  </div>
                ))}
              </dl>
              {isComplete && (
                <p className="mt-3 rounded-lg bg-[#34D399]/10 border border-[#34D399]/30 p-2.5 text-xs text-[#34D399]">
                  Structured summary ready: High-priority staging ticket created for Redis timeout on port 6379.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#A1A1AA]">
              {activeStep >= 0
                ? 'Agent is analyzing document context and selecting extraction tools...'
                : 'Extracted fields and structured output will appear here.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
