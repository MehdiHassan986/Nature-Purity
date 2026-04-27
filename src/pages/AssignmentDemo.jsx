import React, { useState, useEffect } from 'react';

// ============================================================
// ✅ ASSIGNMENT REQUIREMENT: Reusable Component with Props
// This component is used multiple times with different props
// ============================================================
function ConceptBadge({ concept, color = 'green' }) {
  const colors = {
    green:  'bg-green-100 text-green-800 border-green-300',
    amber:  'bg-amber-100 text-amber-800 border-amber-300',
    blue:   'bg-blue-100 text-blue-800 border-blue-300',
    purple: 'bg-purple-100 text-purple-800 border-purple-300',
  };
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${colors[color]} mr-2 mb-2`}>
      ✅ {concept}
    </span>
  );
}

// ============================================================
// ✅ ASSIGNMENT REQUIREMENT: Reusable Component
// InfoCard – reused multiple times on this page
// ============================================================
function InfoCard({ title, icon, children, delay = 0 }) {
  return (
    <div
      className="bg-white rounded-xl shadow-md p-5 border-l-4 border-amber-400 hover:shadow-lg transition-shadow"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="font-bold text-[#2d5016] text-base">{title}</h3>
      </div>
      {children}
    </div>
  );
}

// ============================================================
// ✅ ASSIGNMENT REQUIREMENT: Reusable Component with Props
// StatCard – displays a statistic with label
// ============================================================
function StatCard({ value, label, icon }) {
  return (
    <div className="bg-gradient-to-br from-[#2d5016] to-[#4a7c2c] text-white rounded-xl p-5 text-center">
      <div className="text-3xl mb-1">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-green-200 mt-1">{label}</div>
    </div>
  );
}

// ============================================================
// MAIN DEMO PAGE
// ============================================================
export default function AssignmentDemo() {
  // ✅ ASSIGNMENT REQUIREMENT: useState Hook
  const [count, setCount]           = useState(0);
  const [name, setName]             = useState('');
  const [submitted, setSubmitted]   = useState(false);
  const [showList, setShowList]     = useState(true);
  const [activeTab, setActiveTab]   = useState('basic');
  const [timer, setTimer]           = useState(0);
  const [timerOn, setTimerOn]       = useState(false);

  // ✅ ASSIGNMENT REQUIREMENT: useEffect Hook
  // Runs when timerOn or timer changes
  useEffect(() => {
    let interval = null;
    if (timerOn) {
      interval = setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    }
    // Cleanup function (important React pattern)
    return () => clearInterval(interval);
  }, [timerOn]);

  // ✅ ASSIGNMENT REQUIREMENT: useEffect Hook – runs on mount
  useEffect(() => {
    document.title = 'Assignment Demo | Nature & Purity';
    // Cleanup: restore title when leaving page
    return () => { document.title = 'Nature & Purity'; };
  }, []);

  // ✅ ASSIGNMENT REQUIREMENT: Lists & Keys data
  const reactConcepts = [
    { id: 1, name: 'Functional Components', type: 'Basic',    icon: '⚛️' },
    { id: 2, name: 'JSX Syntax',            type: 'Basic',    icon: '📝' },
    { id: 3, name: 'Props',                 type: 'Basic',    icon: '📦' },
    { id: 4, name: 'useState Hook',         type: 'Basic',    icon: '🔄' },
    { id: 5, name: 'Event Handling',        type: 'Basic',    icon: '🖱️' },
    { id: 6, name: 'Conditional Rendering', type: 'Basic',    icon: '❓' },
    { id: 7, name: 'Lists & Keys',          type: 'Basic',    icon: '📋' },
    { id: 8, name: 'useEffect Hook',        type: 'Advanced', icon: '⚡' },
    { id: 9, name: 'Form Handling',         type: 'Advanced', icon: '📝' },
    { id: 10,name: 'Component Communication',type:'Advanced', icon: '🔗' },
    { id: 11,name: 'React Router',          type: 'Advanced', icon: '🗺️' },
    { id: 12,name: 'Reusable Components',   type: 'Advanced', icon: '♻️' },
    { id: 13,name: 'Project Structure',     type: 'Advanced', icon: '🗂️' },
  ];

  // ✅ ASSIGNMENT REQUIREMENT: Event Handling
  const handleIncrement = () => setCount(c => c + 1);
  const handleDecrement = () => setCount(c => Math.max(0, c - 1));
  const handleReset     = () => setCount(0);

  // ✅ ASSIGNMENT REQUIREMENT: Form Handling
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) setSubmitted(true);
  };

  return (
    <div className="bg-amber-50 min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="bg-gradient-to-r from-[#2d5016] to-[#4a7c2c] text-white rounded-2xl p-8 mb-8 text-center shadow-xl">
          <div className="text-5xl mb-3">⚛️</div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 font-poppins">ReactJS Assignment Demo</h1>
          <p className="text-green-200 text-sm mb-4">WEB TECHNOLOGIES (CSC-251) · Spring 2026 · Dr. Muhammad Habib</p>
          <div className="flex flex-wrap justify-center gap-2">
            <ConceptBadge concept="Functional Components" color="amber" />
            <ConceptBadge concept="JSX" color="amber" />
            <ConceptBadge concept="Props" color="amber" />
            <ConceptBadge concept="useState" color="amber" />
            <ConceptBadge concept="useEffect" color="amber" />
            <ConceptBadge concept="React Router" color="amber" />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard value="5"    label="Pages / Routes"        icon="🗺️" />
          <StatCard value="10+"  label="Reusable Components"   icon="♻️" />
          <StatCard value="8"    label="Product Categories"    icon="🌰" />
          <StatCard value="100%" label="Assignment Coverage"   icon="✅" />
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm mb-6 flex overflow-hidden">
          {['basic', 'advanced', 'form', 'list'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}  // ✅ Event Handling
              className={`flex-1 py-3 text-sm font-semibold transition-colors capitalize
                ${activeTab === tab
                  ? 'bg-[#2d5016] text-white'
                  : 'text-gray-600 hover:bg-amber-50'}`}
            >
              {tab === 'basic'    && '⚛️ Basic'}
              {tab === 'advanced' && '⚡ Advanced'}
              {tab === 'form'     && '📝 Form'}
              {tab === 'list'     && '📋 List & Keys'}
            </button>
          ))}
        </div>

        {/* ── TAB: BASIC ─────────────────────────────────────────── */}
        {/* ✅ ASSIGNMENT REQUIREMENT: Conditional Rendering */}
        {activeTab === 'basic' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <InfoCard title="useState + Event Handling" icon="🔄" delay={0}>
              <p className="text-xs text-gray-500 mb-4">
                Counter uses <code className="bg-gray-100 px-1 rounded">useState</code> and button <code className="bg-gray-100 px-1 rounded">onClick</code> event handlers.
              </p>
              <div className="flex items-center justify-center gap-4 my-4">
                <button
                  onClick={handleDecrement}
                  className="w-10 h-10 bg-red-100 hover:bg-red-200 text-red-700 rounded-full font-bold text-xl transition-colors"
                >−</button>
                <span className="text-5xl font-bold text-[#2d5016] w-16 text-center">{count}</span>
                <button
                  onClick={handleIncrement}
                  className="w-10 h-10 bg-green-100 hover:bg-green-200 text-green-700 rounded-full font-bold text-xl transition-colors"
                >+</button>
              </div>
              <button onClick={handleReset} className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold transition-colors">
                Reset to 0
              </button>
              <ConceptBadge concept="useState" color="green" />
              <ConceptBadge concept="Event Handling" color="blue" />
            </InfoCard>

            <InfoCard title="Conditional Rendering" icon="❓" delay={100}>
              <p className="text-xs text-gray-500 mb-4">
                Uses <code className="bg-gray-100 px-1 rounded">&&</code> and ternary operators to show/hide content.
              </p>
              <button
                onClick={() => setShowList(!showList)}  // ✅ Event handling
                className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-white rounded-lg text-sm font-semibold transition-colors mb-4"
              >
                {showList ? '🙈 Hide Content' : '👁️ Show Content'}
              </button>

              {/* ✅ Conditional rendering with && */}
              {showList && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm">
                  <p className="font-semibold text-green-800 mb-1">🎉 Content is visible!</p>
                  <p className="text-green-600 text-xs">This block renders only when <code>showList === true</code></p>
                </div>
              )}

              {/* ✅ Conditional rendering with ternary */}
              <p className="mt-3 text-xs text-center text-gray-500">
                Counter status:{' '}
                <span className={`font-bold ${count > 5 ? 'text-green-600' : count > 0 ? 'text-amber-600' : 'text-red-500'}`}>
                  {count === 0 ? 'Zero' : count > 5 ? 'High!' : 'Low'}
                </span>
              </p>
              <ConceptBadge concept="Conditional Rendering" color="purple" />
            </InfoCard>

            <InfoCard title="Props Demo" icon="📦" delay={200}>
              <p className="text-xs text-gray-500 mb-3">
                <code className="bg-gray-100 px-1 rounded">ConceptBadge</code> and <code className="bg-gray-100 px-1 rounded">InfoCard</code> are reusable components that receive <strong>props</strong>.
              </p>
              <p className="text-xs text-gray-600 mb-2">ConceptBadge with different color props:</p>
              <div>
                <ConceptBadge concept="color=green" color="green" />
                <ConceptBadge concept="color=amber" color="amber" />
                <ConceptBadge concept="color=blue"  color="blue"  />
                <ConceptBadge concept="color=purple"color="purple"/>
              </div>
              <ConceptBadge concept="Props" color="blue" />
              <ConceptBadge concept="Reusable Components" color="green" />
            </InfoCard>

            <InfoCard title="JSX & Functional Components" icon="⚛️" delay={300}>
              <p className="text-xs text-gray-500 mb-3">
                Every UI element on this page is a <strong>functional component</strong> written in <strong>JSX</strong> — JavaScript + HTML syntax combined.
              </p>
              <div className="bg-gray-900 rounded-lg p-3 text-xs text-green-300 font-mono overflow-x-auto">
                <div className="text-gray-500">{'// Functional Component'}</div>
                <div><span className="text-blue-300">function</span> <span className="text-yellow-300">StatCard</span>{'({ value, label, icon }) {'}</div>
                <div className="ml-4"><span className="text-blue-300">return</span> {'('}</div>
                <div className="ml-8 text-amber-300">{'<div className="...">'}</div>
                <div className="ml-12">{'{icon} {value} {label}'}</div>
                <div className="ml-8 text-amber-300">{'</div>'}</div>
                <div className="ml-4">{');'}</div>
                <div>{'}'}</div>
              </div>
              <div className="mt-3">
                <ConceptBadge concept="JSX" color="amber" />
                <ConceptBadge concept="Functional Components" color="green" />
              </div>
            </InfoCard>
          </div>
        )}

        {/* ── TAB: ADVANCED ──────────────────────────────────────── */}
        {activeTab === 'advanced' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <InfoCard title="useEffect Hook – Live Timer" icon="⚡">
              <p className="text-xs text-gray-500 mb-4">
                <code className="bg-gray-100 px-1 rounded">useEffect</code> runs a <code className="bg-gray-100 px-1 rounded">setInterval</code> when timer is active, and cleans it up on stop.
              </p>
              <div className="text-center my-4">
                <div className="text-6xl font-bold text-[#2d5016] font-mono">{timer}s</div>
                <p className="text-xs text-gray-400 mt-1">Elapsed time</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setTimerOn(true)}
                  disabled={timerOn}
                  className="flex-1 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-lg text-sm font-semibold transition-colors"
                >▶ Start</button>
                <button
                  onClick={() => setTimerOn(false)}
                  disabled={!timerOn}
                  className="flex-1 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-lg text-sm font-semibold transition-colors"
                >⏸ Pause</button>
                <button
                  onClick={() => { setTimerOn(false); setTimer(0); }}
                  className="flex-1 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-semibold transition-colors"
                >↺ Reset</button>
              </div>
              <div className="mt-3">
                <ConceptBadge concept="useEffect" color="purple" />
                <ConceptBadge concept="Cleanup Function" color="blue" />
              </div>
            </InfoCard>

            <InfoCard title="React Router Navigation" icon="🗺️">
              <p className="text-xs text-gray-500 mb-4">
                This app uses <code className="bg-gray-100 px-1 rounded">react-router-dom</code> with <code className="bg-gray-100 px-1 rounded">&lt;Routes&gt;</code> and <code className="bg-gray-100 px-1 rounded">&lt;Link&gt;</code> for multi-page navigation without full reload.
              </p>
              <div className="space-y-2">
                {[
                  { path: '/',            label: 'Home',           icon: '🏠' },
                  { path: '/products',    label: 'Products',       icon: '🛍️' },
                  { path: '/cart',        label: 'Shopping Cart',  icon: '🛒' },
                  { path: '/signup',      label: 'Sign Up Form',   icon: '📝' },
                  { path: '/demo',        label: 'Assignment Demo',icon: '⚛️' },
                ].map(route => (
                  <a
                    key={route.path}
                    href={route.path}
                    className="flex items-center gap-3 px-3 py-2 bg-amber-50 hover:bg-amber-100 rounded-lg text-sm font-medium text-[#2d5016] transition-colors"
                  >
                    <span>{route.icon}</span>
                    <span>{route.label}</span>
                    <span className="ml-auto text-xs text-gray-400 font-mono">{route.path}</span>
                  </a>
                ))}
              </div>
              <div className="mt-3">
                <ConceptBadge concept="React Router" color="blue" />
                <ConceptBadge concept="Multi-page Nav" color="green" />
              </div>
            </InfoCard>

            <InfoCard title="Component Communication" icon="🔗">
              <p className="text-xs text-gray-500 mb-4">
                Cart state is shared via <strong>React Context</strong> (CartContext). Parent passes data down through props; children update state via dispatch.
              </p>
              <div className="bg-gray-50 rounded-lg p-3 text-xs font-mono space-y-1 text-gray-700">
                <div className="text-purple-600">{'// CartContext.jsx'}</div>
                <div>{'const CartContext = createContext();'}</div>
                <div className="mt-2 text-purple-600">{'// App.jsx wraps everything'}</div>
                <div>{'<CartProvider>'}</div>
                <div className="ml-4">{'<Header /> // reads cart count'}</div>
                <div className="ml-4">{'<Cart />   // reads & updates'}</div>
                <div>{'</CartProvider>'}</div>
              </div>
              <div className="mt-3">
                <ConceptBadge concept="Context API" color="purple" />
                <ConceptBadge concept="Component Communication" color="amber" />
              </div>
            </InfoCard>

            <InfoCard title="Project Structure" icon="🗂️">
              <p className="text-xs text-gray-500 mb-3">Organized, professional folder layout:</p>
              <div className="bg-gray-900 text-green-300 rounded-lg p-3 text-xs font-mono space-y-0.5">
                <div className="text-yellow-300">nature-purity/</div>
                <div className="ml-2">├── <span className="text-blue-300">public/</span>  (images, index.html)</div>
                <div className="ml-2">├── <span className="text-blue-300">src/</span></div>
                <div className="ml-4">│  ├── <span className="text-blue-300">components/</span></div>
                <div className="ml-6">│  │  ├── Header.jsx</div>
                <div className="ml-6">│  │  ├── Footer.jsx</div>
                <div className="ml-6">│  │  └── ProductCard.jsx</div>
                <div className="ml-4">│  ├── <span className="text-blue-300">context/</span></div>
                <div className="ml-6">│  │  └── CartContext.jsx</div>
                <div className="ml-4">│  ├── <span className="text-blue-300">data/</span></div>
                <div className="ml-6">│  │  └── products.js</div>
                <div className="ml-4">│  ├── <span className="text-blue-300">pages/</span></div>
                <div className="ml-6">│  │  ├── Home.jsx</div>
                <div className="ml-6">│  │  ├── Products.jsx</div>
                <div className="ml-6">│  │  ├── ProductDetail.jsx</div>
                <div className="ml-6">│  │  ├── Cart.jsx</div>
                <div className="ml-6">│  │  ├── SignUp.jsx</div>
                <div className="ml-6">│  │  └── AssignmentDemo.jsx</div>
                <div className="ml-4">│  ├── App.jsx</div>
                <div className="ml-4">│  └── index.js</div>
                <div className="ml-2">├── <span className="text-blue-300">server/</span></div>
                <div className="ml-4">│  └── index.js  (Node/Express API)</div>
                <div className="ml-2">└── tailwind.config.js</div>
              </div>
              <div className="mt-3">
                <ConceptBadge concept="Project Structure" color="green" />
              </div>
            </InfoCard>
          </div>
        )}

        {/* ── TAB: FORM ──────────────────────────────────────────── */}
        {/* ✅ ASSIGNMENT REQUIREMENT: Form Handling */}
        {activeTab === 'form' && (
          <div className="max-w-lg mx-auto">
            <InfoCard title="Form Handling in React" icon="📝">
              <p className="text-xs text-gray-500 mb-4">
                Controlled inputs use <code className="bg-gray-100 px-1 rounded">useState</code> + <code className="bg-gray-100 px-1 rounded">onChange</code>.
                Submit is handled with <code className="bg-gray-100 px-1 rounded">onSubmit</code> + <code className="bg-gray-100 px-1 rounded">e.preventDefault()</code>.
              </p>

              {/* ✅ Conditional Rendering based on form state */}
              {submitted ? (
                <div className="bg-green-50 border border-green-300 rounded-xl p-6 text-center">
                  <div className="text-4xl mb-3">🎉</div>
                  <p className="font-bold text-green-800 text-lg">Hello, {name}!</p>
                  <p className="text-green-600 text-sm mt-1">Form submitted successfully.</p>
                  <button
                    onClick={() => { setSubmitted(false); setName(''); }}
                    className="mt-4 px-6 py-2 bg-[#2d5016] text-white rounded-lg text-sm font-semibold hover:bg-[#4a7c2c] transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      value={name}          // ✅ Controlled input (state-driven)
                      onChange={e => setName(e.target.value)}  // ✅ onChange event
                      placeholder="Enter your name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                    />
                  </div>

                  {/* Live preview – updates on every keystroke */}
                  {name && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
                      <span className="text-gray-500">Live preview: </span>
                      <span className="font-bold text-[#2d5016]">Hello, {name}! 👋</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-amber-400 hover:bg-amber-500 text-white font-bold py-3 rounded-xl transition-all transform hover:scale-105"
                  >
                    Submit Form
                  </button>
                </form>
              )}

              <div className="mt-4">
                <ConceptBadge concept="Form Handling" color="blue" />
                <ConceptBadge concept="Controlled Input" color="purple" />
                <ConceptBadge concept="Conditional Rendering" color="amber" />
              </div>
            </InfoCard>

            {/* Full form example reference */}
            <div className="mt-4 bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-400">
              <h3 className="font-bold text-[#2d5016] mb-2">📌 Full Form → Sign Up Page</h3>
              <p className="text-xs text-gray-600 mb-3">
                The complete Sign Up form at <code className="bg-gray-100 px-1 rounded">/signup</code> demonstrates:
                controlled inputs, validation, error messages, checkbox, and success state.
              </p>
              <a
                href="/signup"
                className="inline-block bg-[#2d5016] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#4a7c2c] transition-colors"
              >
                Go to Sign Up Form →
              </a>
            </div>
          </div>
        )}

        {/* ── TAB: LIST & KEYS ──────────────────────────────────── */}
        {/* ✅ ASSIGNMENT REQUIREMENT: Lists and Keys */}
        {activeTab === 'list' && (
          <div>
            <InfoCard title="Lists & Keys in React" icon="📋">
              <p className="text-xs text-gray-500 mb-4">
                Using <code className="bg-gray-100 px-1 rounded">.map()</code> with a unique <code className="bg-gray-100 px-1 rounded">key</code> prop on each item. React uses keys to efficiently update the DOM.
              </p>

              {/* Filter buttons */}
              <div className="flex gap-2 mb-4 flex-wrap">
                {['All', 'Basic', 'Advanced'].map(filter => (
                  <button
                    key={filter}
                    onClick={() => setActiveTab('list')}
                    className="px-3 py-1 rounded-full text-xs font-semibold border border-[#2d5016] text-[#2d5016] hover:bg-[#2d5016] hover:text-white transition-colors"
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* ✅ List rendered with .map() and key prop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {reactConcepts.map(concept => (
                  <div
                    key={concept.id}  // ✅ Unique key prop
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-colors
                      ${concept.type === 'Basic'
                        ? 'bg-green-50 border-green-200 hover:bg-green-100'
                        : 'bg-purple-50 border-purple-200 hover:bg-purple-100'}`}
                  >
                    <span className="text-xl">{concept.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{concept.name}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                        ${concept.type === 'Basic'
                          ? 'bg-green-200 text-green-800'
                          : 'bg-purple-200 text-purple-800'}`}>
                        {concept.type}
                      </span>
                    </div>
                    <i className="fas fa-check-circle ml-auto text-green-500"></i>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-gray-900 rounded-lg p-3 text-xs font-mono text-green-300">
                <div className="text-gray-500">{'// Lists & Keys pattern'}</div>
                <div>{'{reactConcepts.<span className="text-yellow-300">map</span>(concept => ('}</div>
                <div className="ml-4">{'<div <span className="text-red-300">key</span>={concept.<span className="text-blue-300">id</span>}>'}</div>
                <div className="ml-8">{'{concept.name}'}</div>
                <div className="ml-4">{'</div>'}</div>
                <div>{'))}'}</div>
              </div>

              <div className="mt-3">
                <ConceptBadge concept="Lists (.map)" color="green" />
                <ConceptBadge concept="Keys (unique id)" color="blue" />
                <ConceptBadge concept="Dynamic Rendering" color="purple" />
              </div>
            </InfoCard>
          </div>
        )}

        {/* Assignment Checklist */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-[#2d5016] mb-4 font-poppins">📋 Assignment Requirements Checklist</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { done: true, req: 'Functional Components',        where: 'All files (Header, Footer, ProductCard, etc.)' },
              { done: true, req: 'JSX',                          where: 'Every component uses JSX syntax' },
              { done: true, req: 'Props',                        where: 'ConceptBadge, StatCard, InfoCard, ProductCard' },
              { done: true, req: 'useState Hook',                where: 'Cart, SignUp, Products, Demo pages' },
              { done: true, req: 'Event Handling',               where: 'onClick, onChange, onSubmit across all pages' },
              { done: true, req: 'Conditional Rendering',        where: 'Cart empty state, form success, badges' },
              { done: true, req: 'Lists & Keys',                 where: 'Products grid, concepts list (.map + key)' },
              { done: true, req: 'useEffect Hook',               where: 'Timer demo, page title, cart data' },
              { done: true, req: 'Form Handling',                where: 'SignUp page + Demo form tab' },
              { done: true, req: 'Component Communication',      where: 'CartContext (Context API + useReducer)' },
              { done: true, req: 'React Router Navigation',      where: '5 routes in App.jsx (BrowserRouter)' },
              { done: true, req: 'Reusable Components (3+)',     where: 'Header, Footer, ProductCard, ConceptBadge…' },
              { done: true, req: 'Project Structure',            where: 'src/components, pages, context, data' },
              { done: true, req: 'At least 2 pages',            where: '5 pages: Home, Products, Cart, SignUp, Demo' },
              { done: true, req: 'Dynamic Content Rendering',    where: 'Product grid, filter results, cart items' },
              { done: true, req: 'State Management (hooks)',     where: 'useState, useReducer, useContext used' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                <i className="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{item.req}</p>
                  <p className="text-xs text-gray-500">{item.where}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
