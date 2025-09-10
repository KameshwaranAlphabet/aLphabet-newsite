
interface MenuItemContent {
  subtitle?: string;
}

export type MenuItem = {
  [key: string]: MenuItemContent | MenuItem[];
};

export const menuData: { menu: MenuItem[] } = {
  "menu": [
    {
      "About aLphabet": [
        {"From our Founder": {}},
        {"Guiding Statements": {}},
        {"Leadership": {"subtitle": "{Write up about all stakeholders}"}},
        {
          "Campuses": [
            {"St Mary’s Road": {}},
            {"Palavakkam": {}},
            {"Our next chapter": {}}
          ]
        },
        {
          "Partnerships": [
            {"Accreditation": {}},
            {"Affiliations": {}}
          ]
        }
      ]
    },
    {
      "Pathways": [
        {
          "The International Baccalaureate": [
            {"Kindergarten": {}},
            {"Early Years Programme (EYP)": {}},
            {"Primary Years Programme (PYP)": {}},
            {"Middle Years Programme (MYP)": {}},
            {"Diploma Programme (DP)": {}}
          ]
        },
        {"Arts": {}},
        {"Languages": {}},
        {
          "Learning Support": [
            {"In PYP – ESL": {}},
            {"Inclusive Support": {}},
            {"Academic Guidance": {}},
            {
              "In MYP and DP": [
                {"English Immersion": {}},
                {"English B": {}},
                {"Self Taught - Korean": {}}
              ]
            }
          ]
        },
        {"The aLphabet Diploma": {}}
      ]
    },
    {
      "Enrollment": [
        {"Have a Question?": {}},
        {"Visit Us!": {}},
        {"Process": {}},
        {"Grade Comparison": {}},
        {"Families Relocating": {}},
        {"Prospectus": {}},
        {"Virtual Tour": {}},
        {"FAQs": {}}
      ]
    },
    {
      "The aLphabet Difference": [
        {
          "Social-Emotional Learning": [
            {"Life skills": {}},
            {"Wellbeing & Mental Health": {}},
            {"Values & Ethics": {}}
          ]
        },
        {"Innovation & Technology": {}},
        {
          "aLphabet initiatives": [
            {"Visual Art": {}},
            {"Media Art": {}},
            {"Design": {}},
            {"Performing Arts": {}},
            {"Sports": {}}
          ]
        },
        {"Community Service": {}},
        {"Sustainability at aLphabet": {}}
      ]
    },
    {
      "Student Life": [
        {"Athletics": {}},
        {"Annual Day": {}},
        {"Design Expo": {}},
        {"Art Expo": {}},
        {"Dance": {}},
        {"Investiture Ceremony": {}},
        {"Carnival": {}},
        {"Summer Camps": {}},
        {"After-school Clubs": {}},
        {"Inter-house Competitions": {}},
        {
          "Exhibitions": [
            {"PYPx": {}},
            {"Personal Project": {}},
            {"ToK": {}}
          ]
        },
        {"World Scholars Cup": {}},
        {"Model United Nations": {}},
        {
          "Beyond the Classroom": [
            {"Primary School Adventures": {}},
            {"Middle & High School Journeys": {}}
          ]
        },
        {"Celebrations of Learning": {}}
      ]
    },
    {
      "University & Beyond": [
        {"IB Results & University Placements": {}},
        {"University Guidance": {}},
        {"Internships & Summer School": {}},
        {"Sat Exam Centre": {}}
      ]
    }
  ]
};
