import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ChevronRight, Circle, Download, ExternalLink, Lightbulb, Briefcase, Building2, FileText, Landmark, Receipt, Shield, Globe, CreditCard, Users } from "lucide-react";

const CHOICES = {
  ready: "I already have a business plan, I just need help launching my company",
  rough: "I roughly have a business plan, and need a bit of help solidifying it and launching it",
  none: "I have no idea what I want to do. I just know I want a business",
};

const BUSINESS_TYPES = [
  "Brick-and-mortar",
  "Online / e-commerce",
  "Service-based",
  "Hybrid",
];

const STRUCTURES = [
  {
    name: "Sole Proprietorship",
    desc: "Simple to start, but no personal liability protection.",
  },
  {
    name: "LLC",
    desc: "Popular for small businesses; flexible with liability protection.",
  },
  {
    name: "Partnership",
    desc: "For two or more owners sharing responsibility and profits.",
  },
  {
    name: "S Corp",
    desc: "Tax election for qualifying businesses; often used as companies grow.",
  },
  {
    name: "C Corp",
    desc: "Most formal structure; common for larger companies and fundraising.",
  },
];

const NYC_LINKS = {
  llc: "https://dos.ny.gov/forming-limited-liability-company-new-york",
  ein: "https://www.irs.gov/businesses/small-businesses-self-employed/employer-id-numbers",
  licenses: "https://www.nyc.gov/nycbusiness",
};

const launchSteps = [
  { key: "register", label: "Register your business", icon: Building2 },
  { key: "ein", label: "Get your EIN", icon: FileText },
  { key: "bank", label: "Open business banking", icon: Landmark },
  { key: "bookkeeping", label: "Set up bookkeeping", icon: Receipt },
  { key: "tax", label: "Prepare for taxes", icon: FileText },
  { key: "licenses", label: "Licenses and permits", icon: Briefcase },
  { key: "insurance", label: "Business insurance", icon: Shield },
  { key: "online", label: "Go live online", icon: Globe },
  { key: "payments", label: "Set up payments", icon: CreditCard },
  { key: "launch", label: "Get your first customers", icon: Users },
];

const planSteps = [
  { key: "problem", label: "Define the problem" },
  { key: "customer", label: "Choose your customer" },
  { key: "offer", label: "Shape your offer" },
  { key: "money", label: "Set pricing and revenue" },
  { key: "validation", label: "Validate your idea" },
];

const fade = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -18 },
  transition: { duration: 0.28 },
};

function StepBadge({ done, label }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-sm font-medium shadow-sm backdrop-blur">
      {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
      <span>{label}</span>
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="space-y-3">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">{eyebrow}</p> : null}
      <h1 className="text-4xl font-black leading-none tracking-tight text-black md:text-6xl">{title}</h1>
      {subtitle ? <p className="max-w-2xl text-base leading-7 text-zinc-700 md:text-lg">{subtitle}</p> : null}
    </div>
  );
}

export default function StartSwiftPrototype() {
  const [screen, setScreen] = useState("intro");
  const [answers, setAnswers] = useState({
    startingPoint: "",
    businessType: "",
    industry: "",
    structure: "",
    businessName: "",
    customer: "",
    problem: "",
    offer: "",
    revenue: "",
    validation: "",
  });
  const [completed, setCompleted] = useState({
    register: false,
    ein: false,
    bank: false,
    bookkeeping: false,
    tax: false,
    licenses: false,
    insurance: false,
    online: false,
    payments: false,
    launch: false,
  });

  const completedCount = Object.values(completed).filter(Boolean).length;
  const progress = Math.round((completedCount / launchSteps.length) * 100);

  const checklist = useMemo(() => {
    const industry = answers.industry.toLowerCase();
    const type = answers.businessType.toLowerCase();
    const items = [];

    if (industry.includes("clothing") || industry.includes("retail") || type.includes("e-commerce")) {
      items.push("Register for sales tax collection and resale-related requirements.");
      items.push("Set up product inventory tracking and returns workflow.");
    }
    if (industry.includes("food") || industry.includes("restaurant") || industry.includes("cafe")) {
      items.push("Check health department permits and food handling requirements.");
    }
    if (industry.includes("fitness") || industry.includes("coach") || industry.includes("trainer") || type.includes("service")) {
      items.push("Consider professional liability insurance and client waivers.");
    }
    if (type.includes("brick") || type.includes("hybrid")) {
      items.push("Review occupancy, signage, and local operating permits.");
    }
    items.push("Open a business bank account and separate personal spending.");
    items.push("Choose simple bookkeeping software before your first month of revenue ends.");
    return items;
  }, [answers.businessType, answers.industry]);

  const setAnswer = (key, value) => setAnswers((prev) => ({ ...prev, [key]: value }));
  const markDone = (key) => setCompleted((prev) => ({ ...prev, [key]: true }));

  const downloadSummary = () => {
    const lines = [
      "STARTSWIFT LAUNCH SUMMARY",
      "",
      `Starting point: ${answers.startingPoint || "Not selected"}`,
      `Business type: ${answers.businessType || "Not selected"}`,
      `Industry: ${answers.industry || "Not entered"}`,
      `Business structure: ${answers.structure || "Not selected"}`,
      `Business name: ${answers.businessName || "Not entered"}`,
      "",
      "Business plan notes:",
      `Problem: ${answers.problem || "-"}`,
      `Customer: ${answers.customer || "-"}`,
      `Offer: ${answers.offer || "-"}`,
      `Revenue: ${answers.revenue || "-"}`,
      `Validation: ${answers.validation || "-"}`,
      "",
      "Launch checklist:",
      ...launchSteps.map((step) => `${completed[step.key] ? "[x]" : "[ ]"} ${step.label}`),
      "",
      "Suggested next actions:",
      ...checklist.map((item) => `- ${item}`),
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "startswift-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const goToLaunch = () => setScreen("launchHub");

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#dcecff_0%,#4da3ff_50%,#dcecff_100%)] p-4 md:p-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-black p-3 shadow-2xl md:p-5">
        <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,#1e7de8_0%,#59adff_100%)] p-5 md:p-8 min-h-[86vh]">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-white/90" />
              <div className="h-3 w-3 rounded-full bg-white/90" />
              <div className="h-3 w-3 rounded-full bg-white/90" />
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm">
              StartSwift
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            <StepBadge done={screen !== "intro"} label="Start" />
            <StepBadge done={["businessType","industry","structure","planProblem","planCustomer","planOffer","planMoney","planValidation","launchHub","register","ein","bank","bookkeeping","tax","licenses","insurance","online","payments","launch","complete"].includes(screen)} label="Plan" />
            <StepBadge done={completed.register} label="Register" />
            <StepBadge done={completed.ein} label="EIN" />
            <StepBadge done={completed.launch} label="Launch" />
          </div>

          <AnimatePresence mode="wait">
            {screen === "intro" && (
              <motion.div key="intro" {...fade} className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-8">
                <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                  <CardContent className="p-6 md:p-10">
                    <SectionTitle
                      eyebrow="Build with clarity"
                      title={<>Start<br />Swift</>}
                      subtitle="Start your business faster, smarter, and with total clarity. StartSwift guides you step by step from idea to launch."
                    />
                  </CardContent>
                </Card>

                <div className="flex flex-col justify-center gap-4">
                  <Card className="rounded-[2rem] border-0 bg-white/95 shadow-xl">
                    <CardContent className="p-5 text-center text-xl font-black md:text-2xl">Select one:</CardContent>
                  </Card>

                  {Object.entries(CHOICES).map(([key, label]) => (
                    <Button
                      key={key}
                      className="h-auto whitespace-normal rounded-[1.75rem] bg-white px-6 py-5 text-lg font-extrabold leading-tight text-black shadow-xl hover:bg-zinc-100"
                      onClick={() => {
                        setAnswer("startingPoint", label);
                        setScreen("businessType");
                      }}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </motion.div>
            )}

            {screen === "businessType" && (
              <motion.div key="businessType" {...fade} className="grid gap-8 md:grid-cols-[1fr_0.95fr]">
                <div className="flex items-center">
                  <SectionTitle title={<>What type of business are you starting?</>} />
                </div>
                <div className="space-y-4">
                  {BUSINESS_TYPES.map((type) => (
                    <Button
                      key={type}
                      className="h-24 w-full rounded-[1.75rem] bg-white text-2xl font-extrabold text-black shadow-xl hover:bg-zinc-100"
                      onClick={() => {
                        setAnswer("businessType", type);
                        setScreen("industry");
                      }}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </motion.div>
            )}

            {screen === "industry" && (
              <motion.div key="industry" {...fade} className="mx-auto max-w-5xl space-y-8 text-center">
                <SectionTitle
                  title={<>{answers.businessType || "Great choice"}. Nice.</>}
                  subtitle="Type in your business industry so StartSwift can tailor your setup path."
                />
                <Card className="mx-auto max-w-3xl rounded-[2rem] border-0 bg-white shadow-xl">
                  <CardContent className="space-y-4 p-6 md:p-8">
                    <p className="text-xl font-black">Type in your business industry:</p>
                    <Input
                      value={answers.industry}
                      onChange={(e) => setAnswer("industry", e.target.value)}
                      placeholder="Restaurant, clothing store, consulting, personal training, skincare brand..."
                      className="h-16 rounded-2xl border-0 bg-zinc-100 text-lg"
                    />
                    <Button
                      className="rounded-2xl bg-black px-8 py-6 text-base font-bold text-white hover:bg-zinc-800"
                      disabled={!answers.industry.trim()}
                      onClick={() => {
                        if (answers.startingPoint === CHOICES.ready) setScreen("structure");
                        else setScreen("planProblem");
                      }}
                    >
                      Continue <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {screen.startsWith("plan") && (
              <motion.div key={screen} {...fade} className="mx-auto max-w-6xl grid gap-6 md:grid-cols-[0.42fr_0.58fr]">
                <Card className="rounded-[2rem] border-0 bg-white/95 shadow-xl">
                  <CardContent className="space-y-4 p-6">
                    <div className="flex items-center gap-3">
                      <Lightbulb className="h-6 w-6" />
                      <p className="text-xl font-black">Business plan builder</p>
                    </div>
                    <p className="text-sm leading-6 text-zinc-700">
                      Because you selected a path that needs planning support, StartSwift will help you shape your idea before launch.
                    </p>
                    <div className="space-y-3 pt-2">
                      {planSteps.map((step) => (
                        <div key={step.key} className="flex items-center gap-3 rounded-2xl bg-zinc-100 px-4 py-3 text-sm font-semibold">
                          {screen.toLowerCase().includes(step.key) ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                          {step.label}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {screen === "planProblem" && (
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-5 p-6 md:p-8">
                      <SectionTitle eyebrow="Step 1" title="What problem are you solving?" subtitle="Keep it simple. What is frustrating, slow, expensive, or missing for your customer?" />
                      <Input value={answers.problem} onChange={(e) => setAnswer("problem", e.target.value)} placeholder="Example: Opening a small business feels confusing and fragmented." className="h-16 rounded-2xl border-0 bg-zinc-100 text-lg" />
                      <Button disabled={!answers.problem.trim()} className="rounded-2xl bg-black px-8 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => setScreen("planCustomer")}>Continue</Button>
                    </CardContent>
                  </Card>
                )}

                {screen === "planCustomer" && (
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-5 p-6 md:p-8">
                      <SectionTitle eyebrow="Step 2" title="Who is this for?" subtitle="Name the main customer you want to serve first." />
                      <Input value={answers.customer} onChange={(e) => setAnswer("customer", e.target.value)} placeholder="Example: first-time entrepreneurs in NYC" className="h-16 rounded-2xl border-0 bg-zinc-100 text-lg" />
                      <Button disabled={!answers.customer.trim()} className="rounded-2xl bg-black px-8 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => setScreen("planOffer")}>Continue</Button>
                    </CardContent>
                  </Card>
                )}

                {screen === "planOffer" && (
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-5 p-6 md:p-8">
                      <SectionTitle eyebrow="Step 3" title="What are you offering?" subtitle="Describe the product, service, or experience in one sentence." />
                      <Input value={answers.offer} onChange={(e) => setAnswer("offer", e.target.value)} placeholder="Example: a guided platform that walks founders from idea to launch" className="h-16 rounded-2xl border-0 bg-zinc-100 text-lg" />
                      <Button disabled={!answers.offer.trim()} className="rounded-2xl bg-black px-8 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => setScreen("planMoney")}>Continue</Button>
                    </CardContent>
                  </Card>
                )}

                {screen === "planMoney" && (
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-5 p-6 md:p-8">
                      <SectionTitle eyebrow="Step 4" title="How will this make money?" subtitle="Think pricing, subscriptions, packages, or product sales." />
                      <Input value={answers.revenue} onChange={(e) => setAnswer("revenue", e.target.value)} placeholder="Example: monthly subscription + one-time concierge services" className="h-16 rounded-2xl border-0 bg-zinc-100 text-lg" />
                      <Button disabled={!answers.revenue.trim()} className="rounded-2xl bg-black px-8 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => setScreen("planValidation")}>Continue</Button>
                    </CardContent>
                  </Card>
                )}

                {screen === "planValidation" && (
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-5 p-6 md:p-8">
                      <SectionTitle eyebrow="Step 5" title="How will you validate the idea?" subtitle="Choose a simple first test before spending too much money." />
                      <Input value={answers.validation} onChange={(e) => setAnswer("validation", e.target.value)} placeholder="Example: interview 10 users and test a landing page with signups" className="h-16 rounded-2xl border-0 bg-zinc-100 text-lg" />
                      <div className="rounded-2xl bg-blue-50 p-4 text-sm leading-6 text-zinc-700">
                        Nice. You now have the bones of a business plan. Next, StartSwift takes you into legal setup and launch.
                      </div>
                      <Button disabled={!answers.validation.trim()} className="rounded-2xl bg-black px-8 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => setScreen("structure")}>Move to business setup</Button>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            )}

            {screen === "structure" && (
              <motion.div key="structure" {...fade} className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
                <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                  <CardContent className="space-y-4 p-6 md:p-8">
                    <SectionTitle title={<>{answers.industry || "Your business"}. Great.</>} subtitle="Step one: let's choose a business structure." />
                    <div className="rounded-2xl bg-zinc-100 p-4 text-sm leading-6 text-zinc-700">
                      Not sure what to pick? LLC is often the most common choice for small businesses that want liability protection with simpler management.
                    </div>
                  </CardContent>
                </Card>
                <div className="space-y-4">
                  {STRUCTURES.map((structure) => (
                    <Button
                      key={structure.name}
                      className="h-auto w-full rounded-[1.75rem] bg-white px-6 py-5 text-left text-black shadow-xl hover:bg-zinc-100"
                      onClick={() => {
                        setAnswer("structure", structure.name);
                        setScreen("register");
                      }}
                    >
                      <div>
                        <div className="text-xl font-extrabold">{structure.name}</div>
                        <div className="mt-1 text-sm font-medium text-zinc-600">{structure.desc}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </motion.div>
            )}

            {screen === "register" && (
              <motion.div key="register" {...fade} className="grid gap-6 md:grid-cols-2">
                <div className="space-y-6">
                  <SectionTitle title={<>Let’s register your {answers.structure || "business"}.</>} subtitle="This is where your business becomes official." />
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-3 p-6">
                      <p className="text-2xl font-black">What happens next:</p>
                      <ul className="space-y-2 text-base leading-7 text-zinc-700">
                        <li>• Finalize your business name</li>
                        <li>• File your formation paperwork with the state</li>
                        <li>• Pay the required filing fee</li>
                        <li>• Save your confirmation documents</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                  <CardContent className="flex h-full flex-col justify-between gap-5 p-6 md:p-8">
                    <div className="space-y-4">
                      <Input value={answers.businessName} onChange={(e) => setAnswer("businessName", e.target.value)} placeholder="Type your business name" className="h-14 rounded-2xl border-0 bg-zinc-100 text-lg" />
                      <a href={NYC_LINKS.llc} target="_blank" rel="noreferrer" className="block">
                        <Button className="w-full rounded-2xl bg-blue-600 px-6 py-6 text-lg font-extrabold text-white hover:bg-blue-700">
                          Go to official filing site <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                    <Button className="rounded-2xl bg-black px-6 py-6 text-lg font-extrabold text-white hover:bg-zinc-800" onClick={() => { markDone("register"); setScreen("ein"); }}>
                      Done? Move to EIN
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {screen === "ein" && (
              <motion.div key="ein" {...fade} className="space-y-6">
                <SectionTitle title="Get your EIN (Tax ID)" subtitle="Your EIN helps your business pay taxes, open bank accounts, and operate more formally." />
                <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr]">
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-3 p-6">
                      <p className="text-2xl font-black">What you’ll do</p>
                      <ul className="space-y-2 text-base leading-7 text-zinc-700">
                        <li>• Use your formation details</li>
                        <li>• Apply with the IRS</li>
                        <li>• Save your EIN confirmation notice</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="flex h-full flex-col justify-between gap-5 p-6 md:p-8">
                      <div className="rounded-2xl bg-blue-50 p-5 text-base leading-7 text-zinc-700">
                        Most founders should apply directly through the IRS so they get their EIN without paying unnecessary third-party service fees.
                      </div>
                      <a href={NYC_LINKS.ein} target="_blank" rel="noreferrer" className="block">
                        <Button className="w-full rounded-2xl bg-blue-600 px-6 py-6 text-lg font-extrabold text-white hover:bg-blue-700">
                          Go to EIN resource <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      </a>
                      <Button className="rounded-2xl bg-black px-6 py-6 text-lg font-extrabold text-white hover:bg-zinc-800" onClick={() => { markDone("ein"); goToLaunch(); }}>
                        Done? Continue building the business
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {screen === "launchHub" && (
              <motion.div key="launchHub" {...fade} className="space-y-6">
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <SectionTitle title="Now let’s actually launch your business." subtitle="After EIN, this is where most founders get stuck. StartSwift keeps going." />
                  <Card className="w-full max-w-md rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-3 p-5">
                      <div className="flex items-center justify-between text-sm font-semibold text-zinc-600">
                        <span>Launch progress</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-3" />
                    </CardContent>
                  </Card>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {launchSteps.map((step) => {
                    const Icon = step.icon;
                    return (
                      <button
                        key={step.key}
                        onClick={() => setScreen(step.key)}
                        className="text-left"
                      >
                        <Card className="h-full rounded-[2rem] border-0 bg-white shadow-xl transition-transform duration-200 hover:-translate-y-1">
                          <CardContent className="flex h-full flex-col gap-4 p-6">
                            <div className="flex items-center justify-between">
                              <div className="rounded-2xl bg-blue-50 p-3"><Icon className="h-6 w-6 text-blue-700" /></div>
                              {completed[step.key] ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : <ChevronRight className="h-5 w-5 text-zinc-500" />}
                            </div>
                            <div>
                              <p className="text-xl font-extrabold text-black">{step.label}</p>
                              <p className="mt-2 text-sm leading-6 text-zinc-600">Tap to complete this part of your setup.</p>
                            </div>
                          </CardContent>
                        </Card>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl bg-black px-6 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => setScreen("complete")}>View final summary</Button>
                </div>
              </motion.div>
            )}

            {[
              ["bank", "Open a business bank account", "Separate personal and business money immediately. Bring your formation documents, EIN, and ownership information to a bank or fintech option.", ["Choose a bank that works for your cash flow", "Bring formation docs and EIN", "Use this account for all business income and expenses"]],
              ["bookkeeping", "Set up bookkeeping", "Do this before your first month closes. It makes taxes, budgeting, and decision-making much easier.", ["Choose software like QuickBooks or Wave", "Create expense categories", "Start saving receipts from day one"]],
              ["tax", "Prepare for taxes", "Your business may need federal, state, local, self-employment, or sales tax setup depending on what you sell and where you operate.", ["Check sales tax obligations if selling products", "Set aside money from each payment", "Know your filing deadlines early"]],
              ["licenses", "Licenses and permits", "Requirements vary by industry and city. This is where StartSwift becomes personalized.", checklist],
              ["insurance", "Get business insurance", "Even very small businesses may want coverage before serving customers.", ["General liability", "Professional liability if you provide advice or services", "Workers’ comp if you hire employees"]],
              ["online", "Build your online presence", "Now make the business visible and trustworthy.", ["Secure your domain name", "Launch a simple website", "Create a business email and claim social handles"]],
              ["payments", "Set up payment processing", "Make it easy for customers to pay you right away.", ["Pick Stripe, Square, Shopify, or another fit", "Test your checkout flow", "Save copies of processing fees for bookkeeping"]],
              ["launch", "Get your first customers", "Start small and learn fast instead of waiting for perfect.", ["Post your launch publicly", "Reach out to your first warm contacts", "Offer an easy first purchase or intro package"]],
            ].map(([key, title, subtitle, bullets]) =>
              screen === key ? (
                <motion.div key={key} {...fade} className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="space-y-5">
                    <SectionTitle title={title} subtitle={subtitle} />
                    <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                      <CardContent className="space-y-3 p-6">
                        <p className="text-2xl font-black">What to do</p>
                        <ul className="space-y-2 text-base leading-7 text-zinc-700">
                          {bullets.map((bullet) => (
                            <li key={bullet}>• {bullet}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="flex h-full flex-col justify-between gap-5 p-6 md:p-8">
                      {key === "licenses" ? (
                        <a href={NYC_LINKS.licenses} target="_blank" rel="noreferrer" className="block">
                          <Button className="w-full rounded-2xl bg-blue-600 px-6 py-6 text-lg font-extrabold text-white hover:bg-blue-700">
                            Check NYC business resources <ExternalLink className="ml-2 h-4 w-4" />
                          </Button>
                        </a>
                      ) : (
                        <div className="rounded-2xl bg-blue-50 p-5 text-base leading-7 text-zinc-700">
                          This screen can later connect to real integrations, referrals, or tools tailored to the user’s business type.
                        </div>
                      )}
                      <div className="flex flex-wrap gap-3">
                        <Button className="rounded-2xl bg-black px-6 py-6 font-bold text-white hover:bg-zinc-800" onClick={() => { markDone(key); goToLaunch(); }}>
                          Mark complete
                        </Button>
                        <Button variant="outline" className="rounded-2xl px-6 py-6 font-bold" onClick={goToLaunch}>
                          Back to checklist
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : null
            )}

            {screen === "complete" && (
              <motion.div key="complete" {...fade} className="mx-auto max-w-6xl space-y-6">
                <SectionTitle title="Your StartSwift summary" subtitle="A simple launch roadmap based on the business you built through the flow." />
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-4 p-6">
                      <p className="text-2xl font-black">Business snapshot</p>
                      <div className="space-y-2 text-base leading-7 text-zinc-700">
                        <p><span className="font-bold text-black">Starting point:</span> {answers.startingPoint || "-"}</p>
                        <p><span className="font-bold text-black">Business type:</span> {answers.businessType || "-"}</p>
                        <p><span className="font-bold text-black">Industry:</span> {answers.industry || "-"}</p>
                        <p><span className="font-bold text-black">Structure:</span> {answers.structure || "-"}</p>
                        <p><span className="font-bold text-black">Business name:</span> {answers.businessName || "-"}</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                    <CardContent className="space-y-4 p-6">
                      <p className="text-2xl font-black">Completed launch items</p>
                      <div className="space-y-2 text-base leading-7 text-zinc-700">
                        {launchSteps.map((step) => (
                          <div key={step.key} className="flex items-center gap-2">
                            {completed[step.key] ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Circle className="h-4 w-4 text-zinc-400" />}
                            <span>{step.label}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <Card className="rounded-[2rem] border-0 bg-white shadow-xl">
                  <CardContent className="space-y-4 p-6 md:p-8">
                    <p className="text-2xl font-black">Personalized next actions</p>
                    <ul className="grid gap-3 md:grid-cols-2">
                      {checklist.map((item) => (
                        <li key={item} className="rounded-2xl bg-zinc-100 px-4 py-3 text-sm font-medium leading-6 text-zinc-700">{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl bg-black px-6 py-6 font-bold text-white hover:bg-zinc-800" onClick={downloadSummary}>
                    Download summary <Download className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="rounded-2xl px-6 py-6 font-bold" onClick={goToLaunch}>
                    Back to launch hub
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
