import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Github, Terminal, BookOpen, Cpu, Zap, Layers, ArrowRight, ExternalLink, Download, Code, Database, TrendingUp, Sparkles, BarChart3, Film, Layout, LineChart, Rocket, FileText, Quote } from 'lucide-react';

// The documentation site is built from the OpenDPD repository (docs/ + mkdocs.yml) and deployed to GitHub Pages.
const RELEASE = '2.5.0';
const INSTALL_SPEC = `"opendpd==${RELEASE}" --torch-backend=auto`;
const COLAB_URL = 'https://colab.research.google.com/github/lab-emi/OpenDPD/blob/main/examples/OpenDPD_Tutorial.ipynb';
const DOCS_URL = 'https://lab-emi.github.io/OpenDPD/';
const docsPage = (path) => `${DOCS_URL}${path}`;

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-3 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={`${import.meta.env.BASE_URL}OpenDPDlogo_new.png`} alt="OpenDPD Logo" className="h-8 w-auto" />
            <span className="hidden min-[355px]:inline font-bold text-xl tracking-tight">OpenDPD</span>
          </div>
          <div className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#whats-new" className="hover:text-white transition-colors">What's New</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#performance" className="hover:text-white transition-colors">Performance</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            <a href="#datasets" className="hover:text-white transition-colors">Datasets</a>
            <a href="#research" className="hover:text-white transition-colors">Research</a>
            <a href="#docs" className="hover:text-white transition-colors">Docs</a>
            <a href="https://github.com/Lab-EMI/OpenDPD" target="_blank" rel="noopener noreferrer" className="text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors flex items-center gap-2">
              <Github size={16} />
              GitHub
            </a>
          </div>
          <a href="/studio/" className="shrink-0 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200 transition-colors">
            Try Studio <ArrowRight size={16} />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto max-w-5xl text-center">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-5 text-sm font-semibold tracking-wide text-cyan-300">OpenDPD {RELEASE}</p>
            <img src={`${import.meta.env.BASE_URL}opendpd-studio-logo-inverse.svg`} alt="OpenDPD Studio" className="mx-auto mb-8 w-full max-w-lg" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Train a digital predistorter.<br />
              <span className="text-gradient">See it learn. In your browser.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Generate standard 5G NR test models, simulate a power amplifier, and train your own DPD in Studio. Explore DPD Arena to compare EVM, output ACLR and model cost across 23 DPD entries.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <a href="/studio/" className="flex items-center gap-3 bg-cyan-300 hover:bg-cyan-200 text-slate-950 px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-cyan-900/30">
                <Layout size={18} />
                Try OpenDPD Studio <ArrowRight size={20} />
              </a>
              <a
                href={COLAB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <Terminal size={18} />
                Try in Colab
              </a>
              <a
                href={DOCS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <BookOpen size={18} />
                Read the Docs
              </a>
            </div>
            <p className="mt-5 text-sm text-slate-400">Download your results before your workspace expires. Cleanup starts after 2 hours of inactivity or at 11:55 or 23:55 UTC, whichever comes first.</p>
            <a href="/studio/" className="mt-10 block overflow-hidden rounded-2xl border border-white/15 bg-slate-900 p-2 text-left shadow-2xl transition-colors hover:border-cyan-300/70 focus-visible:outline focus-visible:outline-4 focus-visible:outline-cyan-300" aria-label="Try OpenDPD Studio from this screenshot">
              <img src={`${import.meta.env.BASE_URL}studio-arena.png`} alt="OpenDPD DPD Arena — APA_200MHz_b configuration rankings" className="w-full rounded-xl" />
              <span className="flex items-center justify-between px-4 py-4 font-semibold text-cyan-200">Open the interactive Studio <ArrowRight size={20} /></span>
            </a>
            <p className="mt-7 text-sm text-slate-400">In an activated Python 3.11–3.15 environment <code className="mt-2 inline-block max-w-full break-words rounded-md bg-slate-900 px-3 py-2 text-slate-200 sm:mt-0 sm:ml-1">uv pip install {INSTALL_SPEC}</code></p>
          </Motion.div>
        </div>
      </section>

      {/* Current release */}
      <section id="whats-new" className="py-24 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Compare DPD models across random seeds</h2>
            <p className="text-slate-400 text-center mb-6 max-w-2xl mx-auto">
              Train one PA model per seed and reuse it across the DPD models you want to compare. The CLI can resume an interrupted study and report each result alongside the mean and standard deviation.
            </p>
            <p className="text-slate-400 text-center mb-6 max-w-2xl mx-auto">
              Hosted Studio allows up to 36 ordinary runs per workspace, 4 hours in total and 1 hour per run. Six models across five seeds need 35 training jobs including the five PAs. Check the remaining time and download your results before <a href={docsPage('guides/server-load/')} className="text-cyan-300 underline underline-offset-4">workspace cleanup</a>.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <a href={docsPage('tutorials/headless-cli/#compare-dpd-models-across-seeds')} className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200 transition-colors">
                Try the five-seed example <ArrowRight size={16} />
              </a>
              <a href={docsPage('tutorials/multi-seed/')} className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">Plan a study and check missing seeds</a>
              <a href={docsPage(`releases/${RELEASE}/`)} className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">{RELEASE} release notes</a>
              <a href={docsPage('guides/signal-generator/#jeffreys-test-signals')} className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">Jeffrey’s Test Signals</a>
              <a href="https://github.com/noyades/PA-standard-sig" className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">PA Standard Signal Library</a>
            </div>
          </Motion.div>

          {/* Arena reference plots */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-2 mb-12"
          >
            <img
              src={`${import.meta.env.BASE_URL}studio-arena-pareto.png`}
              alt="APA_200MHz_b EVM and ACLR versus parameters and arithmetic operations, with Pareto fronts"
              className="rounded-xl w-full"
            />
            <p className="text-center text-slate-400 text-sm mt-3 mb-2">
              APA_200MHz_b test results through one frozen PA model. Diamonds mark each quality–complexity Pareto front.
            </p>
          </Motion.div>

          {/* Arena and training features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <StudioFeatureCard
              icon={<BarChart3 className="text-blue-400" size={20} />}
              title="APA_200MHz_b Rankings"
              description="23 DPD entries and 233 test cases on the same 200 MHz measured capture, with a full parameter sweep and test-only scores."
            />
            <StudioFeatureCard
              icon={<Film className="text-purple-400" size={20} />}
              title="Quality and Cost"
              description="Compare EVM and output ACLR with parameters and arithmetic operations. The same FoM rewards smaller models at equal linearization."
            />
            <StudioFeatureCard
              icon={<Layout className="text-green-400" size={20} />}
              title="Four Pareto Fronts"
              description="Explore EVM and ACLR versus parameter count and operations, with highlighted Pareto fronts and seed error bars."
            />
            <StudioFeatureCard
              icon={<LineChart className="text-amber-400" size={20} />}
              title="Training Curves"
              description="Follow validation scores in Studio or save per-epoch figures and training curves with the original CLI."
            />
            <StudioFeatureCard
              icon={<Layers className="text-rose-400" size={20} />}
              title="Comparison Plots"
              description="Use --step plot to compare the measured PA output with the predicted output of the DPD and PA cascade."
            />
            <StudioFeatureCard
              icon={<Sparkles className="text-cyan-400" size={20} />}
              title="OFDM Demodulator"
              description="Inspect a constellation when the capture has a matching demodulator and signal configuration."
            />
          </div>

          <div className="mb-12 flex flex-col items-center gap-4 text-center">
            <a href="/studio/#/arena" className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-7 py-4 font-bold text-slate-950 hover:bg-cyan-200">Explore DPD Arena <ArrowRight size={20} /></a>
            <p className="max-w-2xl text-sm text-slate-400">The PA and DPD use measured input samples. A frozen PA model predicts the cascade output.</p>
            <a href={docsPage('performance/arena-reference-results/')} className="text-cyan-300 underline underline-offset-4">Read the complete results and audit</a>
          </div>

          {/* Code Example */}
          <div className="glass-panel p-6 max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Code size={18} className="text-blue-400" />
              <span className="text-sm font-semibold text-slate-300">Save training plots on DPA_200MHz</span>
            </div>
            <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm text-slate-300 space-y-2 break-words">
              <div className="text-slate-400"># CLI in your activated environment</div>
              <div>opendpd-cli --dataset_name DPA_200MHz --step train_pa --n_epochs 2</div>
              <div>opendpd-cli --dataset_name DPA_200MHz --step train_dpd --n_epochs 2 <span className="text-green-400">--plot</span></div>
              <div className="mt-4 text-slate-400"># Python API in a separate working directory</div>
              <div><span className="text-purple-400">import</span> opendpd</div>
              <div>opendpd.train_pa(dataset_name='DPA_200MHz', n_epochs=2)</div>
              <div>opendpd.train_dpd(dataset_name='DPA_200MHz', n_epochs=2, <span className="text-green-400">plot=True</span>)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Cpu className="text-blue-400" />}
              title="PyTorch Native"
              description="Train neural PA and DPD models with PyTorch on CPU, NVIDIA CUDA or Apple silicon."
            />
            <FeatureCard
              icon={<Layers className="text-purple-400" />}
              title="End-to-End Pipeline"
              description="Complete workflow from data acquisition and pre-processing to model training and validation."
            />
            <FeatureCard
              icon={<Zap className="text-amber-400" />}
              title="Model Comparison"
              description="Compare linearization, parameter counts and operations per sample in DPD Arena."
            />
          </div>
        </div>
      </section>

      {/* Performance Metrics Section */}
      <section id="performance" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Arena results at 447 parameters</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="glass-panel p-8">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="text-green-400" size={24} />
                <h3 className="text-xl font-bold">TRes-GRU</h3>
              </div>
              <div className="space-y-4">
                <MetricItem label="Parameters" value="447" />
                <MetricItem label="Operations / sample" value="987" />
                <MetricItem label="Output ACLR" value="-49.49 dBc" />
                <MetricItem label="EVM" value="-48.61 dB" />
              </div>
            </div>
            <div className="glass-panel p-8">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="text-amber-400" size={24} />
                <h3 className="text-xl font-bold">TRes-DeltaGRU</h3>
              </div>
              <div className="space-y-4">
                <MetricItem label="Parameters" value="447" />
                <MetricItem label="Operations / sample" value="1,053" />
                <MetricItem label="Output ACLR" value="-48.77 dBc" />
                <MetricItem label="EVM" value="-47.93 dB" />
              </div>
            </div>
          </div>
          <p className="text-center text-slate-400 text-sm">
            These two offline configurations use the same frozen PA on APA_200MHz_b. EVM and output ACLR are test means over three seeds. Both DeltaGRU thresholds are zero. See the <a href={docsPage('performance/arena-reference-results/#offline_overlap_200_100')} className="text-cyan-300 underline underline-offset-4">complete Arena table</a> for every configuration.
          </p>
          <p className="text-center text-sm mt-4">
            <a href={docsPage('benchmark/')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
              <BarChart3 size={16} />
              Read the PA modeling and DPD benchmark, methods and evidence
              <ArrowRight size={14} />
            </a>
          </p>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-24 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">How PA and DPD training work</h2>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                First fit a PA model to paired input and output samples. Freeze the PA, then train a predistorter through it. Test the cascade on held-out data before exporting the predistorted signal for measurement.
              </p>
              <ul className="space-y-4 mb-8">
                <ListItem text="Modular backbone system" />
                <ListItem text="Quantization-aware training" />
                <ListItem text="Rich visualization tools" />
                <ListItem text="End-to-end learning pipeline" />
              </ul>
              <a
                href="https://github.com/Lab-EMI/OpenDPD"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <Code size={18} />
                View Source Code
                <ArrowRight size={16} />
              </a>
              <a
                href={docsPage('training/')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors ml-0 md:ml-4 mt-4 md:mt-0"
              >
                <BookOpen size={18} />
                Training Guide
              </a>
            </div>
            <div className="flex-1">
              <div className="glass-panel p-2">
                <img src={`${import.meta.env.BASE_URL}OpenDPDv2.png`} alt="OpenDPD Architecture" className="rounded-xl w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Datasets Section */}
      <section id="datasets" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Built-in measured datasets</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <DatasetCard
              title="APA_200MHz_b"
              description="The measured capture used by DPD Arena. Compare configurations with the same frozen PA."
              band="200 MHz"
            />
            <DatasetCard
              title="APA_200MHz"
              description="A separate measurement from the same PA. Keep the two captures distinct in reports."
              band="200 MHz"
            />
            <DatasetCard
              title="DPA_200MHz"
              description="Ten LTE carriers with 64-QAM. Use this dataset for the quick start and Colab tutorial."
              band="200 MHz"
            />
            <DatasetCard
              title="DPA_160MHz"
              description="Four 40 MHz carriers with 1024-QAM."
              band="160 MHz"
            />
          </div>
          <p className="text-center text-sm mt-8">
            <a href={docsPage('datasets/')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
              <Database size={16} />
              CSV format, spec.json reference and how to add a PA of your own
              <ArrowRight size={14} />
            </a>
          </p>
        </div>
      </section>

      {/* Getting Started Section */}
      <section className="py-24 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Quick Start</h2>
          <p className="mx-auto mb-8 max-w-2xl text-center text-slate-300">
            Start in an empty directory with <a className="text-cyan-300 underline" href={docsPage('install/')}>uv installed</a>. Run these commands in order. Two epochs check the workflow. Use a longer training budget for model comparisons.
          </p>
          <div className="glass-panel p-4 sm:p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="hidden sm:block p-2 bg-blue-500/20 rounded-lg">
                <Download className="text-blue-400" size={24} />
              </div>
              <div className="min-w-0 flex-1 break-words">
                <h3 className="text-xl font-bold mb-2">Installation</h3>
                <div className="bg-slate-950 rounded-lg p-3 sm:p-4 font-mono text-[13px] sm:text-sm text-slate-300 mb-4">
                  <div className="select-all">uv venv --python 3.12</div>
                  <div className="select-all mt-3">uv pip install --python .venv {INSTALL_SPEC}</div>
                  <div className="select-all mt-3">uv run --no-project --python .venv opendpd --version</div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-6">
              <div className="hidden sm:block p-2 bg-purple-500/20 rounded-lg">
                <Terminal className="text-purple-400" size={24} />
              </div>
              <div className="min-w-0 flex-1 break-words">
                <h3 className="text-xl font-bold mb-2">Train PA Model</h3>
                <div className="bg-slate-950 rounded-lg p-3 sm:p-4 font-mono text-[13px] sm:text-sm text-slate-300 mb-4">
                  <div className="select-all mt-3">uv run --no-project --python .venv opendpd-cli --dataset_name DPA_200MHz --step train_pa --n_epochs 2</div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="hidden sm:block p-2 bg-green-500/20 rounded-lg">
                <Zap className="text-green-400" size={24} />
              </div>
              <div className="min-w-0 flex-1 break-words">
                <h3 className="text-xl font-bold mb-2">Train DPD Model</h3>
                <div className="bg-slate-950 rounded-lg p-3 sm:p-4 font-mono text-[13px] sm:text-sm text-slate-300">
                  <div className="select-all mt-3">uv run --no-project --python .venv opendpd-cli --dataset_name DPA_200MHz --step train_dpd --n_epochs 2</div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <a
              href={COLAB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-lg font-medium transition-all text-lg"
            >
              <BookOpen size={20} />
              Try Interactive Tutorial
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section id="docs" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Documentation</h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Installation, the end-to-end workflow, datasets, the benchmark and the Python API, kept in sync with the repository.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <DocCard
              icon={<Rocket className="text-blue-400" size={20} />}
              title="Installation"
              description="Install uv, create a Python environment, and install OpenDPD with native GUI and PyTorch dependencies."
              href={docsPage('install/')}
            />
            <DocCard
              icon={<Layers className="text-purple-400" size={20} />}
              title="End-to-End Training"
              description="PA modeling, DPD learning, quantization-aware training and validation, step by step."
              href={docsPage('training/')}
            />
            <DocCard
              icon={<Database className="text-green-400" size={20} />}
              title="Datasets"
              description="The built-in measured datasets, their format, and adding a custom PA."
              href={docsPage('datasets/')}
            />
            <DocCard
              icon={<BarChart3 className="text-amber-400" size={20} />}
              title="Benchmark"
              description="PA modeling and DPD results across model families, with methodology and evidence."
              href={docsPage('benchmark/')}
            />
            <DocCard
              icon={<FileText className="text-rose-400" size={20} />}
              title="API Reference"
              description="Choose the Python pipeline, workspace SDK or Studio HTTP API and find your output files."
              href={docsPage('api/')}
            />
            <DocCard
              icon={<Quote className="text-cyan-400" size={20} />}
              title="Citing OpenDPD"
              description="Find BibTeX entries for the framework and research papers, and cite a leaderboard result."
              href={docsPage('community/citation/')}
            />
          </div>
          <div className="text-center">
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-medium transition-colors text-lg"
            >
              <BookOpen size={20} />
              Open the Documentation
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-24 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Research & Publications</h2>
          <div className="space-y-6">
            <PaperCard
              title="OpenDPD: An Open-Source End-to-End Learning & Benchmarking Framework"
              venue="ISCAS 2024"
              link="https://ieeexplore.ieee.org/abstract/document/10558162"
            />
            <PaperCard
              title="MP-DPD: Low-Complexity Mixed-Precision Neural Networks"
              venue="IMS/MWTL 2024"
              link="https://ieeexplore.ieee.org/document/10502240"
            />
            <PaperCard
              title="DeltaDPD: Exploiting Dynamic Temporal Sparsity"
              venue="IMS/MWTL 2025"
              link="https://ieeexplore.ieee.org/abstract/document/11006082/"
            />
          </div>
          <p className="text-center text-sm mt-8">
            <a href={docsPage('community/citation/')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
              <Quote size={16} />
              How to cite OpenDPD (BibTeX entries)
              <ArrowRight size={14} />
            </a>
            <a href={docsPage('reproducing/')} className="mt-3 block text-blue-400 hover:text-blue-300">
              Reproduce the original paper results
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-slate-950">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-400">
            <img src={`${import.meta.env.BASE_URL}OpenDPDlogo_new.png`} alt="Logo" className="h-6 opacity-50" />
            <span>© Lab of Efficient Machine Intelligence</span>
          </div>
          <div className="flex gap-6 text-slate-400 text-sm">
            <a href={DOCS_URL} className="hover:text-white transition-colors">Documentation</a>
            <a href="https://github.com/Lab-EMI/OpenDPD" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://www.tudemi.com" className="hover:text-white transition-colors">Lab Website</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass-panel p-8 hover:bg-white/10 transition-colors duration-300">
      <div className="mb-4 p-3 bg-white/5 rounded-lg w-fit">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

function ListItem({ text }) {
  return (
    <li className="flex items-center gap-3 text-slate-300">
      <div className="h-1.5 w-1.5 rounded-full bg-blue-400" />
      {text}
    </li>
  );
}

function PaperCard({ title, venue, link }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="block group">
      <div className="glass-panel p-6 flex items-center justify-between group-hover:border-blue-500/30 transition-all">
        <div>
          <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-400 transition-colors">{title}</h3>
          <span className="text-sm text-slate-400 bg-slate-800 px-2 py-1 rounded">{venue}</span>
        </div>
        <ExternalLink size={20} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
      </div>
    </a>
  );
}

function MetricItem({ label, value }) {
  return (
    <div className="flex justify-between items-center gap-3 py-2 border-b border-white/5 last:border-0">
      <span className="text-slate-400">{label}</span>
      <span className="shrink-0 font-bold text-white">{value}</span>
    </div>
  );
}

function StudioFeatureCard({ icon, title, description }) {
  return (
    <div className="glass-panel p-6 hover:bg-white/10 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
        <h3 className="font-bold">{title}</h3>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function DocCard({ icon, title, description, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block group">
      <div className="glass-panel p-6 h-full group-hover:bg-white/10 group-hover:border-blue-500/30 transition-all">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
            <h3 className="font-bold group-hover:text-blue-400 transition-colors">{title}</h3>
          </div>
          <ExternalLink size={16} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      </div>
    </a>
  );
}

function DatasetCard({ title, description, band }) {
  return (
    <div className="glass-panel p-6 hover:bg-white/10 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-bold text-lg">{title}</h3>
        <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">{band}</span>
      </div>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  );
}

export default App;
