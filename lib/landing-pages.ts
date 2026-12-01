type LandingPage = {
  title: string;
  description: string;
  heading: string;
  example: string;
  details: string[];
  related: { path: string; label: string };
};

export const features = {
  inbox: {
    title: "WhatsApp team inbox",
    description: "Give every customer conversation a clear owner. Assign chats, add context and keep sales and support work in one shared workspace.",
    heading: "Give every WhatsApp chat a clear owner",
    example: "When a customer follows up on an order, the agent who picks up the chat can see the earlier exchange and reply from the same conversation. Assign the chat to the teammate handling the order so the customer has a clear point of contact.",
    related: { path: "/solutions/customer-support", label: "See the customer support workflow" },
    details: ["Assign and track conversations across team members", "Keep customer messages and replies in one timeline", "Use conversation labels and lead assignment", "See message delivery and read status"],
  },
  "whatsapp-campaigns": {
    title: "WhatsApp campaign management",
    description: "Create campaigns around approved templates, selected audiences and measurable delivery and engagement.",
    heading: "Send targeted broadcasts and measure engagement",
    example: "For a weekend promotion, choose an audience that has opted in, select an approved marketing template and schedule the send. Use delivery, read and reply rates to understand where customers engaged.",
    related: { path: "/features/message-templates", label: "Explore WhatsApp message templates" },
    details: ["Manage approved message templates", "Segment contacts for targeted broadcasts", "Schedule campaign sends", "Monitor delivery, read and reply activity"],
  },
  chatbot: {
    title: "WhatsApp chatbot software",
    description: "Use a no-code chatbot builder to answer common questions, present choices and route a customer to the right team.",
    heading: "Guide customers to an answer or an agent",
    example: "A product enquiry can start with a menu for sizing, stock or delivery. Give customers the next step based on their selection and route questions that need individual attention to the team inbox.",
    related: { path: "/features/inbox", label: "Explore the shared team inbox" },
    details: ["Build menu-based chatbot flows", "Present interactive response choices", "Apply conditions to customer selections", "Hand conversations over to a human agent"],
  },
  automation: {
    title: "WhatsApp automation platform",
    description: "Automate follow-ups and routine workflow steps while keeping important conversations visible to the team.",
    heading: "Set up follow-ups around customer activity",
    example: "After a lead asks for more information, a workflow can assign the conversation and schedule the follow-up. When a customer responds, the team can continue the conversation from the inbox.",
    related: { path: "/features/chatbot", label: "Explore the no-code chatbot" },
    details: ["Create automated follow-up sequences", "Trigger multi-step workflows", "Route leads to team members", "Connect API and webhook actions on Advance"],
  },
  "message-templates": {
    title: "WhatsApp message templates",
    description: "Organize the templates you need to start conversations and send useful updates through Meta's WhatsApp Business Platform.",
    heading: "Choose a template for the message you need to send",
    example: "Use a utility template for an order update, a marketing template for an offer or an authentication template for a verification code. Once a template is approved, your team can reuse it with the appropriate customer or order details.",
    related: { path: "/features/whatsapp-campaigns", label: "Explore WhatsApp campaigns" },
    details: ["Marketing templates for promotions and outreach", "Utility templates for transactions and account updates", "Authentication templates for verification", "Media headers and interactive response buttons"],
  },
} satisfies Record<string, LandingPage>;

export const solutions = {
  "real-estate": {
    title: "WhatsApp for real estate",
    description: "Qualify property enquiries, share listings and coordinate site visits from the same customer conversation.",
    heading: "Manage property enquiries from first contact to a site visit",
    example: "Ask about location, budget and viewing availability in the first exchange. Assign the enquiry to the relevant agent and keep the listing details and visit follow-up in the same chat.",
    related: { path: "/features/automation", label: "Explore follow-up automation" },
    details: ["Capture and organize lead information", "Send property updates through approved templates", "Assign enquiries to agents", "Automate viewing follow-ups"],
  },
  ecommerce: {
    title: "WhatsApp for e-commerce",
    description: "Support the customer journey from product question and order update to repeat purchase.",
    heading: "Keep product questions and order updates in one place",
    example: "A shopper who asked about sizing before purchase can return to the same chat for delivery support. Use approved utility templates for relevant order updates and give your team the conversation history when a reply comes in.",
    related: { path: "/features/message-templates", label: "Explore templates for order updates" },
    details: ["Share order and delivery updates", "Answer product questions in the team inbox", "Segment repeat and campaign audiences", "Automate routine customer updates"],
  },
  "customer-support": {
    title: "WhatsApp for customer support",
    description: "Bring customer questions into a shared inbox and route each conversation to the right agent.",
    heading: "Route routine questions and hand off complex issues",
    example: "A customer can choose an order, billing or product enquiry from a chatbot menu. Assign the conversation to an agent when the question needs a personal reply, with the earlier messages available in the inbox.",
    related: { path: "/features/inbox", label: "Explore the shared team inbox" },
    details: ["Assign support conversations", "Add labels and internal context", "Build answer flows for frequent questions", "Hand chats to agents when automation is not enough"],
  },
} satisfies Record<string, LandingPage>;
