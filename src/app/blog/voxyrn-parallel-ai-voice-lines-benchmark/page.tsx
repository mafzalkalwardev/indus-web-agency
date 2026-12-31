import type { Metadata } from "next";
import {
  BlogArticle,
  BlogTable,
  Code,
  SiteLink,
} from "@/components/blog/BlogArticle";
import { getBlogPost } from "@/lib/blog";
import { breadcrumbJsonLd, techArticleJsonLd } from "@/lib/schema";
import { articleSocialMeta } from "@/lib/seo-meta";

const post = getBlogPost("voxyrn-parallel-ai-voice-lines-benchmark")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  ...articleSocialMeta({
    title: post.title,
    description: post.description,
    path: post.path,
    publishedTime: post.publishedAt,
    keywords: post.tags,
  }),
};

export default function VoxyrnBenchmarkPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: post.path },
    ]),
    techArticleJsonLd({
      title: post.title,
      description: post.description,
      path: post.path,
      publishedAt: post.publishedAt,
      keywords: post.tags,
    }),
  ];

  return (
    <BlogArticle
      jsonLd={jsonLd}
      eyebrow="Voice AI benchmark"
      title={post.title}
      description="Real latency, host CPU, and model-contention measurements from 1, 2, 5, and 10 local WebRTC voice lines on an 8-logical-processor Windows PC—and what the test does and does not prove."
      publishedAt={post.publishedAt}
      readMinutes={post.readMinutes}
      toc={[
        { id: "hardware-stack-and-latency-target", label: "Hardware, Stack, and Latency Target" },
        { id: "series-1-deterministic-replies", label: "Series 1: Deterministic Replies" },
        { id: "series-2-local-conversation-model", label: "Series 2: Local Conversation Model" },
        { id: "adaptive-capacity-controls", label: "How These Numbers Shaped Adaptive Capacity Controls" },
        { id: "pre-dial-compliance", label: "Pre-Dial Compliance and Telephony Scaling Guardrails" },
        { id: "what-this-test-does-not-prove", label: "What This Test Does Not Prove" },
        { id: "practical-sizing-takeaway", label: "Practical Sizing Takeaway" },
      ]}
      related={[
        { href: "/voice-ai-tts", label: "Voice AI and custom TTS" },
        { href: "/multilingual-voice-calling-agents", label: "Multilingual voice calling agents" },
        { href: "/calling-sms-gateways", label: "Calling and SMS gateways" },
        { href: "/compare/self-hosted-tts-vs-cloud-voice-apis", label: "Self-hosted TTS vs cloud APIs" },
        { href: "/telecom", label: "Outbound telecom software" },
        { href: "/realtime-voice-ai-infrastructure", label: "Real-time voice AI infrastructure" },
        { href: "/products", label: "Licensed products" },
      ]}
    >
      <p>
        When engineering teams size a self-hosted{" "}
        <SiteLink href="/voice-ai-tts">voice AI and local TTS</SiteLink> calling stack, one question
        comes before everything else:{" "}
        <strong>how many parallel AI voice lines can a single ordinary Windows PC hold before reply latency breaks?</strong>
      </p>
      <p>
        On December 27, 2026, while building <strong>Voxyrn</strong> at INDUS Web Agency, we ran two
        local WebRTC load-test series to get an honest, logged answer instead of guessing from CPU
        core counts. Every number below comes verbatim from <Code>docs/WEBRTC_LOAD_TEST.md</Code> in{" "}
        <Code>mafzalkalwardev/voxyrn</Code>, including the turns that missed our two-second goal.
      </p>

      <section id="hardware-stack-and-latency-target" className="scroll-mt-28">
        <h2>Hardware, Stack, and Latency Target</h2>
        <p className="mt-3">Both series ran on the same everyday machine:</p>
        <ul className="mt-3">
          <li>
            <strong>Host:</strong> Windows PC with <strong>8 logical processors</strong> and{" "}
            <strong>16 GiB RAM</strong>
          </li>
          <li>
            <strong>Background load:</strong> An existing dialer batch was running throughout the
            measurements, so host CPU includes unrelated workloads
          </li>
          <li>
            <strong>Transport:</strong> Local WebRTC peer connections with separate audio bridges per
            line; <strong>zero external phone numbers dialed</strong>
          </li>
          <li>
            <strong>Speech stack:</strong> Local <strong>Zipformer</strong> (STT), local{" "}
            <strong>Piper</strong> (TTS), and a separate local <strong>Whisper</strong> (
            <Code>tiny</Code>) decoder verifying every returned audio stream for line markers and
            cross-line bleed
          </li>
          <li>
            <strong>Conversation model (Series 2):</strong> Local <strong>Qwen 2.5 1.5B</strong> (GGUF)
            inside the production conversation agent
          </li>
        </ul>
        <p className="mt-3">
          <strong>Target:</strong> a verified first audible reply in <strong>under 2.00 seconds</strong>,
          measured from the nominal end of the prompt WAV to first audible audio received by the
          simulated caller.
        </p>
      </section>

      <section id="series-1-deterministic-replies" className="scroll-mt-28">
        <h2>Series 1: Deterministic Replies (1 to 10 Lines, Speech &amp; Audio Pipeline)</h2>
        <p className="mt-3">
          First, we isolated the browser, WebRTC bridges, Zipformer STT, and Piper TTS using a
          deterministic agent that echoed each caller&apos;s unique number and item (no free-form LLM
          inference).
        </p>
        <BlogTable
          numericFrom={3}
          headers={[
            "Connected lines",
            "Agent isolation",
            "Prompt timing",
            "Verified",
            "Under 2 s",
            "Median",
            "Slowest",
            "Mean host CPU",
          ]}
          rows={[
            ["1", "Separate profile", "Single", "1/1", "1/1", "1.59 s", "1.59 s", "79.1%"],
            ["2", "Separate profiles", "Together", "2/2", "2/2", "1.57 s", "1.75 s", "62.4%"],
            ["5", "Separate tabs", "Together", "5/5", "2/5", "2.00 s", "2.08 s", "100.0%"],
            ["5", "Separate tabs", "1 s apart", "5/5", "5/5", "1.15 s", "1.28 s", "51.7%"],
            ["10", "Separate tabs", "1 s apart", "10/10", "10/10", "1.53 s", "1.90 s", "84.6%"],
          ]}
        />

        <h3 className="mt-8">Key observations from Series 1</h3>
        <ul className="mt-3">
          <li>
            <strong>Two separate profiles met the &lt;2.00 s target simultaneously</strong> (1.57 s
            median, 1.75 s slowest, 62.4% mean CPU).
          </li>
          <li>
            <strong>Five simultaneous prompts saturated the host</strong> at{" "}
            <strong>100.0% mean CPU</strong>, dropping under-2s compliance to 2/5 (2.00 s median, 2.08 s
            slowest). The harness&apos;s CPU gate halted simultaneous escalation after 5 lines.
          </li>
          <li>
            <strong>One-second staggering restored headroom:</strong> 5 lines spaced 1 s apart dropped
            median latency to <strong>1.15 s</strong> (slowest 1.28 s, 51.7% CPU). Ten lines staggered
            across <strong>9.016 seconds</strong> achieved <strong>10/10</strong> verified replies under
            2 seconds (median <strong>1.53 s</strong>, slowest <strong>1.90 s</strong>, mean CPU{" "}
            <strong>84.6%</strong>).
          </li>
          <li>
            <strong>Clean audio isolation across all 23 exchanges:</strong> Every inbound transcript and
            independently decoded reply carried only its own line&apos;s number and item, with zero
            cross-line markers and zero dropped capture blocks. (Marker checks still tolerate minor STT
            slips: in the single-line run, Zipformer transcribed <Code>&quot;discuss&quot;</Code> as{" "}
            <Code>&quot;disgust&quot;</Code> while still capturing the number and item.)
          </li>
        </ul>

        <h3 className="mt-8">Where latency actually sits: STT vs. voice synthesis</h3>
        <p className="mt-3">
          Stage-5 timings show that incoming speech recognition is <strong>not</strong> the bottleneck:
        </p>
        <ul className="mt-3">
          <li>
            <strong>5 simultaneous prompts:</strong> Median STT = <strong>0.156 s</strong>; median
            recognition-to-synthesized-audio interval = <strong>1.156 s</strong>.
          </li>
          <li>
            <strong>5 prompts 1 s apart:</strong> Median STT = <strong>0.141 s</strong>; median
            recognition-to-synthesized-audio interval = <strong>0.375 s</strong>.
          </li>
        </ul>
        <p className="mt-3">
          Producing the voice response—not transcribing the caller—dominated end-to-end delay. That
          distinction is critical when evaluating{" "}
          <SiteLink href="/compare/self-hosted-tts-vs-cloud-voice-apis">
            self-hosted TTS vs. cloud voice APIs
          </SiteLink>
          : local STT is already fast on CPU, so synthesis and model queueing dictate conversational
          responsiveness.
        </p>
      </section>

      <section id="series-2-local-conversation-model" className="scroll-mt-28">
        <h2>Series 2: Local Conversation Model (Qwen 2.5 1.5B + Zipformer + Piper)</h2>
        <p className="mt-3">
          Real <SiteLink href="/multilingual-voice-calling-agents">multilingual voice calling agents</SiteLink>{" "}
          require live LLM generation on every turn. In Series 2, we ran{" "}
          <strong>independent temporary agent profiles</strong>, separate WebRTC connections, the
          production conversation agent, local <strong>Qwen 2.5 1.5B</strong>, Zipformer, Piper, and a
          separate Whisper verifier. Each simulated caller requested a different fruit order
          confirmation (one turn per profile).
        </p>
        <BlogTable
          numericFrom={2}
          headers={[
            "Profiles",
            "Prompt spacing",
            "Verified",
            "Verified under 2 s",
            "Fallbacks",
            "Slowest reply",
          ]}
          rows={[
            ["1", "Single", "1/1", "1/1", "0", "1.65 s"],
            ["2", "1 s", "2/2", "1/2", "0", "2.16 s"],
            ["5", "1 s", "3/5", "1/5", "2", "2.34 s"],
            ["2", "2 s", "2/2", "1/2", "0", "2.28 s"],
            ["5", "2 s", "5/5", "4/5", "0", "2.16 s"],
          ]}
        />

        <h3 className="mt-8">Why model contention beat CPU% as the real bottleneck</h3>
        <p className="mt-3">
          In the <strong>5 profiles / 1 s spacing</strong> run, <strong>2 of 5 requests hit a busy model</strong>{" "}
          and triggered fallbacks (only 3/5 verified, 1/5 under 2 s), yet{" "}
          <strong>mean host CPU was only 57.1%</strong>.
        </p>
        <p className="mt-3">
          A naive scheduler watching only host CPU% would read 57% as plenty of headroom and keep
          adding lines straight into LLM queue contention.
        </p>
        <p className="mt-3">
          In the final <strong>5 profiles / 2 s spacing</strong> run—using live VAD settings and a
          bounded wait for the model—all <strong>5/5</strong> replies verified with exact items and
          quantities, <strong>0 fallbacks</strong>, <strong>0 dropped capture blocks</strong>,{" "}
          <strong>1.77 s median latency</strong>, and <strong>53.5% mean host CPU</strong>. Even then,
          the slowest reply was <strong>2.16 s</strong> (4/5 under 2 s). Because multiple settings
          changed in that final run, we treat the gain as a combined result rather than isolating
          spacing alone.
        </p>
      </section>

      <section id="adaptive-capacity-controls" className="scroll-mt-28">
        <h2>How These Numbers Shaped Adaptive Capacity Controls</h2>
        <p className="mt-3">
          In Voxyrn&apos;s parallel scheduler,{" "}
          <strong>model contention and free RAM sit alongside CPU% as hard gates</strong>:
        </p>
        <ul className="mt-3">
          <li>
            <strong>Gradual slot ramp-up:</strong> Starts with up to <strong>2 browser slots</strong> and
            adds one slot only after <strong>8 seconds</strong> of sustained headroom (CPU &lt;70%, ≥1
            GiB free RAM plus ~500 MiB per profile).
          </li>
          <li>
            <strong>Model-aware dial pacing:</strong> New dials start at least <strong>2 seconds apart</strong>{" "}
            on a local LLM (1 second on cloud), adding 1 second whenever CPU hits 70% or free RAM drops
            below 1.5 GiB.
          </li>
          <li>
            <strong>Explicit backoff:</strong> Lowers the slot limit at <strong>80% CPU</strong> or &lt;
            <strong>1.25 GiB</strong> free RAM; pauses new dials at <strong>90% CPU</strong> or &lt;
            <strong>1 GiB</strong> free RAM; holds new starts for <strong>15 seconds</strong> after any
            local model timeout or busy response.
          </li>
          <li>
            <strong>In-memory Piper caching:</strong> Identical Piper phrases reuse synthesized audio
            across calls sharing the same voice configuration (up to 4 configs, 128 entries or 16 MiB
            each) while keeping playback independent.
          </li>
        </ul>
      </section>

      <section id="pre-dial-compliance" className="scroll-mt-28">
        <h2>Pre-Dial Compliance and Telephony Scaling Guardrails</h2>
        <p className="mt-3">
          Local concurrency benchmarks never override telecom law or carrier rules. Under TCPA and FCC
          regulations, outbound AI calls are treated as artificial/prerecorded calls. Production
          deployments must enforce <strong>pre-dial compliance gates</strong> before dialing: verifiable
          legal consent, National and internal DNC suppression, allowed local calling hours, explicit
          AI disclosure, and a working opt-out (enforced in Voxyrn&apos;s <Code>src/compliance.py</Code>{" "}
          and preflight).
        </p>
        <p className="mt-3">
          Likewise, personal browser accounts such as Google Voice prohibit automated concurrent
          calling and multi-account scaling under their Acceptable Use Policy. Legitimate multi-line
          production scale belongs on registered carrier infrastructure—such as{" "}
          <SiteLink href="/calling-sms-gateways">calling and SMS gateways</SiteLink> using Programmable
          Voice, Media Streams, STIR/SHAKEN, CNAM, and A2P registration.
        </p>
      </section>

      <section id="what-this-test-does-not-prove" className="scroll-mt-28">
        <h2>What This Test Does Not Prove</h2>
        <p className="mt-3">Every trustworthy benchmark states its boundaries:</p>
        <ol className="mt-3">
          <li>
            <strong>No proof of 10-line LLM capacity:</strong> The 10-line stage used shared browser
            tabs (not 10 Chrome profiles) and deterministic replies (no LLM), staggered over 9.016
            seconds. Ten simultaneous prompts were not tested.
          </li>
          <li>
            <strong>Sub-2s latency is not guaranteed on every live turn:</strong> With Qwen 2.5 1.5B,
            the best 5-profile run still had a 2.16 s slowest turn (4/5 under 2 s).
          </li>
          <li>
            <strong>Single-turn synthetic prompts only:</strong> Real callers interrupt, speak
            simultaneously regardless of dial pacing, and build multi-turn context.
          </li>
          <li>
            <strong>Shared non-idle CPU host:</strong> An existing dialer batch ran throughout testing,
            and no NVIDIA CUDA GPU was benchmarked.
          </li>
          <li>
            <strong>Local WebRTC only:</strong> Zero dropped capture blocks and zero cross-line markers
            do not exclude faint acoustic leakage or external PSTN/SIP carrier jitter.
          </li>
        </ol>
      </section>

      <section id="practical-sizing-takeaway" className="scroll-mt-28">
        <h2>Practical Sizing Takeaway</h2>
        <p className="mt-3">
          On one 8-logical-processor, 16 GiB Windows PC running local Zipformer, Piper, and Qwen 2.5
          1.5B on CPU:
        </p>
        <ul className="mt-3">
          <li>
            <strong>1–2 parallel lines</strong> hold up comfortably even under simultaneous speech.
          </li>
          <li>
            <strong>Up to 5 staggered lines</strong> can complete verified local-model turns with zero
            fallbacks if you pace starts, bound model waits, and tolerate occasional turns just above 2
            seconds.
          </li>
          <li>
            <strong>Above 5 concurrent local-LLM lines</strong>, move to GPU acceleration, multiple
            worker nodes, or hybrid cloud inference—and validate with repeated multi-turn tests on an
            idle host first.
          </li>
        </ul>
        <p className="mt-6 text-sm">
          <em>
            Benchmarked by{" "}
            <SiteLink href="/founder">Muhammad Afzal Kalwar</SiteLink>, INDUS Web
            Agency. Source: <Code>mafzalkalwardev/voxyrn</Code> (<Code>docs/WEBRTC_LOAD_TEST.md</Code>).
          </em>
        </p>
      </section>
    </BlogArticle>
  );
}
