import { useState } from "react";
import { CircleQuestionMark, Table } from "lucide-react";

const tabs = ["About Me", "Experiences", "Recommended"];

const content = {
  "About Me": `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...`,
  "Experiences": "Professional experiences and career highlights will be displayed here.",
  "Recommended": "Recommendations and testimonials from colleagues and clients."
};

export const ProfileWidget = () => {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <div className="bg-widget border border-widget-border rounded-[2rem] p-6 shadow-lg">
      <div className="flex items-start gap-4 mb-6">
        <button className="p-3 rounded-full">
          <CircleQuestionMark className="w-5 h-5 text-muted-foreground" />
        </button>
        
        <div className="flex-1 bg-card rounded-[1.75rem] p-2 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-3 rounded-[1.5rem] font-medium transition-all ${
                activeTab === tab
                  ? "bg-tab-active text-foreground shadow-md"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button className="p-3 rounded-full">
          <Table className="w-6 h-6 text-muted-foreground" />
        </button>
        
     <div className="flex-1 max-h-[180px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {content[activeTab as keyof typeof content]}
          </p>
        </div>
      </div>
    </div>
  );
};