const fs = require('fs');
let content = fs.readFileSync('src/data/businessIdeas.js', 'utf8');

// Function to fix whyItWorks arrays that have embedded business object data
const fixWhyItWorks = (businessName, correctFirstLine) => {
  // Pattern: Find whyItWorks array with corrupted first line
  const regex = new RegExp(
    `(name: "${businessName}",\\s+tagline:.*?viabilityScore.*?whyItWorks: \\[)\\s*"[^"]*name: "${businessName}",[\\s\\S]*?whyItWorks: ([^"]*)"`,
    'g'
  );
  
  content = content.replace(regex, (match, prefix, corruptedRemainder) => {
    // Extract just the actual first point from the corrupted text
    return prefix + `\n      "${correctFirstLine}",`;
  });
};

// Fix each corrupted business
fixWhyItWorks("Garage Organizing Service", "Average project is $1,000-$3,000");
fixWhyItWorks("Gutter Cleaning Service", "Charge $150-300 per home for 2-3 hours work");
fixWhyItWorks("House Cleaning Service", "Recurring weekly/monthly revenue of $100-200 per clean");
fixWhyItWorks("Pressure Washing Service", "Equipment costs under $1,000");
fixWhyItWorks("Window Cleaning Service", "Residential jobs are $150-300 for 2-3 hours");
fixWhyItWorks("Irrigation System Maintenance", "Service calls are $100-300 for 1-2 hours");
fixWhyItWorks("Pet Waste Removal Service", "Charge $15-30 per visit, takes 10-15 minutes");
fixWhyItWorks("Swimming Pool Maintenance", "Charge $100-200/month per pool for weekly service");
fixWhyItWorks("Courier Service", "Charge $15-50 per delivery based on distance");
fixWhyItWorks("Delivery Service", "Earn $15-25 per hour plus tips");
fixWhyItWorks("Package Delivery Service", "Amazon Flex pays $18-25/hour");
fixWhyItWorks("Junk Hauling Service", "Charge $150-600 per load, takes 1-3 hours");
fixWhyItWorks("Taxi or Rideshare Service", "Earn $15-30 per hour after expenses");

fs.writeFileSync('src/data/businessIdeas.js', content, 'utf8');
console.log('Applied comprehensive fixes');
