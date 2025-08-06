import { FiSearch } from "react-icons/fi";
import { useState } from "react";
import { Link } from "react-router-dom";

const GPTsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const categories = [
    {
      title: "Education",
      tools: [
        { name: "AI Tutor", description: "Personalized AI tutoring for students.", img: "https://img.freepik.com/premium-photo/robot-humanoid-reading-book_31965-7734.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Math Solver", description: "Step-by-step solutions for math problems.", img: "https://img.freepik.com/free-photo/child-calculator-finance-copy-space-education_1134-1025.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Code Explainer", description: "Understand complex code with AI explanations.", img: "https://img.freepik.com/free-photo/scripting-computer-language-code-programming-developer-technology-concept_53876-125414.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" }
      ]
    },
    {
      title: "Writing",
      tools: [
        { name: "AI Copywriter", description: "Generate high-quality content instantly.", img: "https://img.freepik.com/premium-photo/chat-got-concept_173387-4639.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Blog Assistant", description: "Helps in creating blog posts efficiently.", img: "https://img.freepik.com/free-photo/online-message-blog-chat-communication-envelop-graphic-icon-concept_53876-139717.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Story Generator", description: "Generate creative stories based on prompts.", img: "https://img.freepik.com/premium-photo/this-is-my-story-motivational-inspirational-quotes_21336-10170.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" }
      ]
    },
    {
      title: "Productivity",
      tools: [
        { name: "Task Manager", description: "Manage and organize your tasks smartly.", img: "https://img.freepik.com/free-photo/schedule-planner-task-agenda-checklist-concept_53876-124095.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "AI Scheduler", description: "Optimize your daily schedule with AI.", img: "https://img.freepik.com/free-photo/robot-with-christmas-calendar_1048-4267.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Email Assistant", description: "Automate email drafting and responses.", img: "https://img.freepik.com/free-photo/letter-envelop-message-notification-concept_53876-13786.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" }
      ]
    },
    {
      title: "Research & Analysis",
      tools: [
        { name: "Data Analyzer", description: "AI-powered data insights and reports.", img: "https://img.freepik.com/free-photo/business-person-looking-finance-graphs_23-2150461313.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Market Researcher", description: "Get detailed market research with AI.", img: "https://img.freepik.com/free-photo/man-working-hard-supermarket_329181-17356.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Trend Predictor", description: "Analyze trends and make data-driven predictions.", img: "https://img.freepik.com/free-photo/arrangement-with-colorful-shapes_23-2148879428.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" }
      ]
    },
    {
      title: "Life Style",
      tools: [
        { name: "AI Fitness Coach", description: "Personalized AI-powered fitness plans.", img: "https://img.freepik.com/free-photo/data-stats-around-person-doing-physical-activity_23-2150165162.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Recipe Generator", description: "Get AI-recommended recipes based on ingredients.", img: "https://img.freepik.com/free-photo/top-view-food-ingredients-with-vegetable-soup-bowl-notebook_23-2148834720.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" },
        { name: "Mindfulness Coach", description: "AI-powered mindfulness and meditation guidance.", img: "https://img.freepik.com/premium-photo/keep-calm-no-stress-young-african-american-man-is-sitting-lotus-position-while-his-colleagues-are-arguing-nearby-multiracial-people-working-together-modern-office_452079-6.jpg?ga=GA1.1.620907397.1744942870&semt=ais_hybrid&w=740" }
      ]
    },
    {
      title: "Programming AI Tools",
      tools: [
        { name: "Code Generator", description: "Generate optimized code snippets instantly.", img: "" },
        { name: "Bug Fixer", description: "AI-powered debugging and error fixing assistant.", img: "" },
        { name: "API Builder", description: "Generate REST APIs efficiently with AI.", img: "" }
      ]
    }
  ];

  return (
    <div className="w-full min-h-screen bg-gray-100 text-gray-900 py-10 px-6">
      <div className="max-w-3xl mx-auto mb-6">
        <div className="flex items-center bg-white shadow-md p-3 rounded-lg">
          <FiSearch className="text-gray-600 text-xl mr-2" />
          <input 
            type="text" 
            placeholder="Search GPTs..." 
            className="w-full focus:outline-none" 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value.toLowerCase())} 
          />
        </div>
      </div>

      {categories.map((category, index) => {
        const filteredTools = category.tools.filter(tool => 
          tool.name.toLowerCase().includes(searchTerm) ||
          category.title.toLowerCase().includes(searchTerm)
        );

        if (filteredTools.length === 0) return null;

        return (
          <div key={index} className="mb-10">
            <h2 className="text-3xl font-bold mb-4 text-center">{category.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {filteredTools.map((tool, idx) => (
                <div key={idx} className="bg-white p-4 shadow-lg rounded-lg text-center">
                  <img src={tool.img} alt={tool.name} className="w-full h-40 object-cover rounded-md mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
                  <p className="text-gray-600 mb-3">{tool.description}</p>
                  <Link to="/chat" className="text-blue-600 font-medium">Try Now</Link>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default GPTsPage;
