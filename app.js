const planData = {
  safety: [
    "New or progressively worsening toe or ankle weakness.",
    "Numbness, tingling, foot drop, coldness, or color change.",
    "Rapidly increasing swelling, bruising, or pain.",
    "A painful pop followed by loss of strength.",
    "True buckling or repeated giving-way episodes.",
    "Locking that prevents movement, becomes painful, or occurs more frequently.",
    "New inability to bear weight.",
    "Significant calf pain or swelling, chest pain, or shortness of breath.",
    "Fever, spreading redness, or unusual heat around the ankle."
  ],
  rulesIntro: [
    "Only increase one variable at a time: repetitions, resistance, range, speed, instability, or impact.",
    "Initially leave at least 48 hours between impact sessions.",
    "Because chronic deep popping and occasional locking are already present, do not repeatedly reproduce it during exercise. Painless occasional popping may be monitored. Increasing locking, pain, swelling, or instability warrants another evaluation."
  ],
  responseRules: [
    {
      response: "Green",
      tone: "green",
      meaning: "Pain 0-2/10, mild stiffness or muscular effort, normal movement quality, symptoms settle within about an hour, and the ankle is unchanged the following morning.",
      adjustment: "Continue. After two green sessions, add repetitions, resistance, range, or complexity."
    },
    {
      response: "Yellow",
      tone: "yellow",
      meaning: "Pain around 3/10, mild temporary increase in stiffness, slight loss of movement quality, or the ankle is mildly more sensitive the next morning.",
      adjustment: "Repeat the same load or reduce volume by 25-30%."
    },
    {
      response: "Red",
      tone: "red",
      meaning: "Sharp pain, pain above 4/10, painful popping, catching, locking, giving way, increasing limp, new weakness, or increased swelling later that day or the next morning.",
      adjustment: "Stop that exercise. Reduce the next session by 30-50%; seek reassessment if symptoms persist."
    }
  ],
  equipment: [
    "Lace-up ankle brace or semirigid stirrup brace.",
    "Supportive athletic shoes with room for the brace.",
    "Light and medium long resistance bands.",
    "Sturdy chair or countertop and a 10-20 cm step.",
    "Backpack or adjustable dumbbell for progressive loading.",
    "Floor tape and a measuring tape.",
    "Foam balance pad later in rehab; a folded towel can be an initial substitute.",
    "Optional light compression sleeve for swelling."
  ],
  earlyCare: [
    "Protect the ankle from twisting and use a brace for weight-bearing activity.",
    "Bear weight progressively as tolerated while keeping gait reasonably even.",
    "Use compression and elevation when swelling is present.",
    "Apply cold through a cloth for 10-15 minutes when it provides comfort.",
    "Perform ankle pumps and gentle pain-limited movement.",
    "Avoid forceful inversion, aggressive stretching, running, jumping, and prolonged walking with a pronounced limp."
  ],
  phases: [
    {
      id: "phase1",
      phase: "Phase 1",
      title: "Protected movement and normalizing weight bearing",
      subtitle: "Likely starting phase now",
      goals: [
        "Reduce remaining swelling.",
        "Restore comfortable dorsiflexion and plantarflexion.",
        "Walk with progressively less limp.",
        "Activate calf, dorsiflexors, evertors, foot muscles, and hip muscles.",
        "Prevent further inversion episodes."
      ],
      dosage: "Perform mobility daily. Perform strengthening once daily unless stated otherwise.",
      details: [
        {
          title: "Walking dosage",
          text: [
            "Begin with a distance you can complete with only a mild limp. Use several short bouts instead of one long walk.",
            "Add about 2-5 minutes when pain stays at 0-2/10, the limp does not increase, swelling is unchanged later that day, and the ankle is no worse the following morning."
          ]
        }
      ],
      criteriaTitle: "Advance to Phase 2 when all are present",
      criteria: [
        "Resting pain is 0-2/10 and walking pain stays at or below 3/10.",
        "Swelling is minimal and stable.",
        "You can fully bear weight in a supportive shoe.",
        "You can walk 10-15 minutes with a near-normal gait.",
        "You can perform 20 controlled seated heel raises.",
        "You can stand on the left leg for 10 seconds beside a counter without buckling.",
        "Dorsiflexion and plantarflexion are improving.",
        "There has been no painful locking or giving way."
      ],
      note: "Mass General's nonoperative protocol similarly uses full weight bearing, decreasing pain, and minimal swelling as initial progression criteria.",
      exercises: [
        ["Ankle pumps", "2 sets x 20; 3-5 times daily; 2 seconds each direction", "Move straight up and down. Stop before painful end range. Avoid rolling the sole inward.", "Smaller range -> full comfortable range"],
        ["Seated ankle dorsiflexion slide", "Foot flat; slide knee forward over foot, 2 x 10 with 2-3-second hold; 2-3 times daily", "Heel stays down; knee tracks over second/third toe. Avoid arch collapse or knee drifting inward.", "Short movement -> progressively move knee farther forward"],
        ["Four-direction isometrics", "Push gently into hand, wall, or immovable object: 5 x 10 seconds each direction; 1-2 times daily", "Begin at 20-30% effort. Keep knee and hip still. Eversion should not reproduce snapping or locking.", "Lower effort or omit provoking direction -> 50-70% effort"],
        ["Seated heel raise", "3 x 12; tempo 2 seconds up, 1-second hold, 3 seconds down", "Press through base of big toe and second toe. Keep heel vertical.", "Both feet equally loaded -> more weight through left -> add backpack weight"],
        ["Seated toe raise", "3 x 15; tempo 2-1-2", "Heels stay planted; lift forefoot without rocking backward.", "Both feet -> left emphasized -> standing toe raises"],
        ["Short-foot exercise", "Draw ball of big toe gently toward heel without curling toes; 2 x 8 with 5-second holds", "Maintain heel, big-toe base, and little-toe base contact. Avoid clawing toes.", "Seated -> standing"],
        ["Standing weight shifts", "Holding counter, shift forward/back and side-to-side; 2 x 10 each direction", "Keep foot flat and ankle upright. Avoid dropping suddenly onto left side.", "More hand support -> less support -> mini-march"],
        ["Gait practice", "3-5 minutes, 2-4 times daily", "Short, even steps; heel contact followed by controlled roll toward toes. Stop when limp noticeably increases.", "Cane in right hand if needed -> unsupported walking"],
        ["Bridge", "2-3 x 10, 3 days weekly; tempo 2-1-3", "Ribs down, knees aligned, push evenly through both feet.", "Shorter lift -> full bridge -> band around knees"],
        ["Side-lying hip abduction", "2-3 x 10 each side, 3 days weekly", "Keep pelvis stacked and toes facing forward. Avoid rotating leg toward ceiling.", "Bent-knee version -> straight leg -> ankle weight"]
      ]
    },
    {
      id: "phase2",
      phase: "Phase 2",
      title: "Range of motion and foundational strength",
      subtitle: "Normalize walking, stairs, and safe single-leg balance",
      goals: [
        "Restore dorsiflexion.",
        "Normalize level walking and stair mechanics.",
        "Build ankle and calf capacity.",
        "Establish safe single-leg balance.",
        "Begin lower-body gym patterns."
      ],
      dosage: "Mobility can be daily. Strength training should occur three days weekly with at least one day between harder sessions. Balance can be practiced four to six days weekly.",
      details: [
        {
          title: "Measuring dorsiflexion",
          text: [
            "Use the knee-to-wall test: face a wall with the left foot straight ahead, keep the heel down, and touch the knee to the wall.",
            "Move the foot backward until you find the greatest pain-free distance. Measure from the big toe to the wall and compare with the right side.",
            "Avoid forcing through a hard joint block or sharp front-of-ankle pain."
          ]
        }
      ],
      criteriaTitle: "Advance to Phase 3 when",
      criteria: [
        "Level walking and ordinary stairs are free of a meaningful limp.",
        "You can walk continuously for 30 minutes without increased swelling or next-morning pain.",
        "Knee-to-wall distance is within about 2 cm of the right side.",
        "You can balance on the left leg for 30-45 seconds with no more than two brief corrections.",
        "You can perform at least 12-15 full-height single-leg heel raises or at least 70-80% of your right-side number.",
        "You can complete 3 x 15 band dorsiflexion and eversion reps without painful popping, locking, or substitution.",
        "You can perform 10 controlled step-downs from a 10-15 cm step.",
        "There has been no giving way and no increase in locking for at least one week."
      ],
      exercises: [
        ["Knee-to-wall dorsiflexion", "3 x 10 with 2-3-second hold; daily", "Heel down, knee tracks over toes, arch controlled. Calf stretch or ankle stiffness is acceptable; sharp front pinching is not.", "Foot closer to wall -> increase distance gradually"],
        ["Straight-knee calf stretch", "3 x 30 seconds; daily", "Back knee straight, heel down, toes forward.", "Shorter stance -> deeper stance"],
        ["Bent-knee soleus stretch", "3 x 30 seconds; daily", "Bend back knee while keeping heel down.", "Shallow bend -> deeper bend"],
        ["Band dorsiflexion", "3 x 12-15; 3 days weekly; tempo 2-1-3", "Move only at ankle. Avoid lifting entire leg.", "Lighter band -> stronger band"],
        ["Band eversion", "2-3 x 12-15; 3 days weekly; tempo 2-1-3", "Turn sole outward without rotating hip. Keep heel supported. Stop for painful popping or locking.", "Isometric eversion -> light band -> greater resistance/endurance"],
        ["Band inversion", "2 x 12-15; 3 days weekly, comfortable range", "Move slowly and avoid forceful end-range inversion.", "Isometric -> light band -> fuller range"],
        ["Double-leg heel raise", "3 x 8-15; 3 days weekly; tempo 2-1-3", "Rise evenly, maintain heel height, keep weight through first and second toes.", "Seated -> double leg -> shift 60-70% left -> single leg"],
        ["Standing toe raise", "3 x 15-20; 3 days weekly", "Back against wall if needed; lift forefeet while heels remain down.", "Seated -> standing -> heels farther from wall"],
        ["Box squat or sit-to-stand", "3 x 8-12; 3 days weekly; tempo 3 seconds down, brief pause, 2 seconds up", "Knees track over toes, tripod foot stays planted, weight remains even.", "Higher chair with hand support -> lower chair -> goblet squat"],
        ["Single-leg balance", "3 x 20-30 seconds; 5 days weekly", "Stand beside counter. Keep knee softly bent and pelvis level. Avoid gripping aggressively with toes.", "Fingertip support -> no support -> head turns"],
        ["Clock taps", "Standing on left leg, tap right foot forward, diagonal, side, and backward; 2 rounds x 4-5 directions", "Reach slowly while left knee tracks over foot. Avoid collapsing inward.", "Short reaches with support -> longer reaches -> no support"],
        ["Lateral band walk", "2 x 8-12 steps each way; 2-3 days weekly", "Feet stay parallel; take controlled steps; pelvis remains level.", "Band above knees -> band at ankles"],
        ["Stationary bicycle", "10-20 minutes, 3-5 days weekly, easy to moderate effort", "Seat high enough to avoid excessive ankle bend; smooth cadence.", "Low resistance -> longer duration -> moderate resistance"]
      ]
    },
    {
      id: "phase3",
      phase: "Phase 3",
      title: "Progressive strength, proprioception, and whole-leg control",
      subtitle: "Prepare the ankle for impact",
      goals: [
        "Build calf, soleus, evertor, dorsiflexor, foot, hip, and trunk capacity.",
        "Restore dynamic single-leg balance.",
        "Prepare the ankle for impact.",
        "Return to normal lower-body strength training."
      ],
      dosage: "Strength train three days weekly. Balance can be performed four or five days weekly. Begin impact preparation only after strength and walking criteria are met.",
      details: [
        {
          title: "Initial impact preparation",
          text: [
            "Start when brisk walking, calf raises, step-downs, and balance are green.",
            "Snap-down to athletic stance: 3 x 5. Rise onto toes, drop into a shallow squat, and hold for two seconds.",
            "Double-leg forward/back line hops: 2 x 10 each direction.",
            "Low step-off and stick: step from 10-15 cm, land on both feet, hold for two seconds; 2-3 x 5."
          ]
        },
        {
          title: "Landing cues",
          text: [
            "Land quietly through the midfoot and heel.",
            "Keep knees aligned over the second and third toes.",
            "Absorb through ankles, knees, and hips.",
            "Finish completely stable before the next repetition.",
            "Common mistakes include stiff-legged landing, excessive inward knee movement, repeatedly landing on the outside edge of the foot, and continuing after landing quality declines."
          ]
        }
      ],
      criteriaTitle: "Progress to running and Phase 4 when",
      criteria: [
        "Pain is 0-1/10 during ordinary walking and no more than 2/10 during training.",
        "There is no reactive swelling later that day or the following morning.",
        "Knee-to-wall dorsiflexion is within 1-2 cm of the right side.",
        "You can perform 25 controlled single-leg heel raises, or an equal number to the right side.",
        "Single-leg balance and multidirectional reach are at least 90% of the other side with good movement quality.",
        "You can perform 10 controlled single-leg squats or step-downs.",
        "You can complete 20 double-leg pogos, 10 gentle single-leg pogos, and five low lateral hop-and-holds without pain, apprehension, sway, or next-day reaction.",
        "You can briskly walk for 30 minutes.",
        "There has been no giving way or problematic locking."
      ],
      note: "Do not perform eyes-closed balance on an unstable surface while alone. That combination creates unnecessary fall risk.",
      exercises: [
        ["Single-leg heel raise", "3-4 x 6-12; 2-3 days weekly; tempo 2-1-3", "Use one fingertip for balance only. Rise to full height and keep heel vertical.", "Assisted single-leg -> body weight -> step edge -> backpack/dumbbell"],
        ["Seated soleus raise", "3 x 12-20; 2-3 days weekly; tempo 2-1-3", "Knee near 90 degrees, heel moves through full range, load rests over lower thigh.", "Body weight -> backpack/dumbbell"],
        ["Eversion endurance", "3 x 15-25; 3 days weekly", "Slow return phase; keep hip still. Stop if deep pop becomes painful or produces locking.", "Light band -> stronger band -> cable resistance"],
        ["Split squat", "3 x 8-12 each side; 2-3 days weekly; tempo 3-1-2", "Front foot remains flat, knee tracks over toes, pelvis stays level.", "Short stance with support -> full split squat -> weighted"],
        ["Step-up", "3 x 8-12 each side; 2-3 days weekly", "Push through working leg rather than springing from rear foot.", "Low step -> higher step -> weighted"],
        ["Lateral step-down", "3 x 6-10; 2-3 days weekly; 3-second lowering", "Maintain arch and knee alignment; lightly tap opposite heel.", "Lower step -> higher step -> weighted"],
        ["Single-leg Romanian deadlift", "3 x 6-10; 2-3 days weekly", "Hinge at hip, pelvis remains level, supporting knee softly bent.", "Hands on support -> body weight -> dumbbell"],
        ["Single-leg multidirectional reach", "2-3 rounds x 5 reaches in each direction; 4 days weekly", "Reach with control and return without hopping or collapsing inward.", "Short reach -> longer reach -> reach while holding light weight"],
        ["Foam-pad balance", "3 x 20-30 seconds; 3-4 days weekly", "Perform next to a counter. Maintain upright ankle and soft knee.", "Firm floor -> folded towel -> foam pad"],
        ["Ball toss or dual-task balance", "3 x 30 seconds", "Begin with easy chest passes. Keep balance quality more important than catching every ball.", "Two-leg or tandem -> single leg -> varied throw direction"],
        ["Short-foot during squat or balance", "2 x 8 with 5-second holds", "Maintain tripod contact without curling toes.", "Seated -> standing -> loaded movement"]
      ]
    },
    {
      id: "phase4",
      phase: "Phase 4",
      title: "Running, agility, plyometrics, and unrestricted gym return",
      subtitle: "Impact work initially no more than every other day",
      goals: [
        "Complete each plyometric level with green symptoms before advancing.",
        "Build from bilateral landing toward unilateral landing and agility.",
        "Return to running on flat, predictable surfaces first.",
        "Change one feature at a time: speed, angle, distance, repetitions, or unpredictability."
      ],
      dosage: "Keep at least 48 hours between the first several running sessions. Use supportive shoes and a brace initially. Keep jogging conversational.",
      details: [
        {
          title: "Level A: Bilateral landing and elastic work",
          text: [
            "Snap-down: 3 x 5.",
            "Double-leg pogos: 3 x 20.",
            "Forward/back line hops: 3 x 10.",
            "Side-to-side line hops: 3 x 10.",
            "Small squat jump with controlled landing: 3 x 5.",
            "Step-off from 10-20 cm and stick: 3 x 5."
          ]
        },
        {
          title: "Level B: Unilateral landing",
          text: [
            "Single-leg pogo: 3 x 8-15.",
            "Forward hop and hold: 3 x 5.",
            "Diagonal hop and hold: 3 x 5.",
            "Low lateral bound and hold: 3 x 5 each direction.",
            "Single-leg step-off and hold from 10 cm: 2 x 5.",
            "Hold every landing for two seconds. An unstable landing does not count as a completed repetition."
          ]
        },
        {
          title: "Level C: Repeated hops and agility",
          text: [
            "Continuous forward single-leg hops: 3 x 5.",
            "Lateral line hops: 3 x 10.",
            "Figure-of-eight jogging: 4 laps.",
            "Lateral shuffle: 4 x 10-15 metres.",
            "Acceleration and controlled deceleration: 6 x 10-20 metres.",
            "Planned 45-degree cuts at 50-60% speed, then 70-80%, then 90%.",
            "Add 90-degree cuts only after 45-degree cuts are symptom-free and controlled."
          ]
        }
      ],
      criteriaTitle: "Reduce or repeat a session when",
      criteria: [
        "Pain reaches 3/10.",
        "Gait changes.",
        "Swelling increases.",
        "Next-morning symptoms rise."
      ]
    }
  ],
  runProgression: [
    ["1", "5-minute walk, then 30 seconds jog/90 seconds walk x 10"],
    ["2", "1 minute jog/2 minutes walk x 8"],
    ["3", "2 minutes jog/1 minute walk x 8"],
    ["4", "4 minutes jog/1 minute walk x 6"],
    ["5", "8 minutes jog/1 minute walk x 3"],
    ["6", "Continuous easy jog for 20 minutes"],
    ["7 onward", "Add 3-5 minutes per successful session until reaching 30 minutes"]
  ],
  gym: [
    { title: "Now and Phase 1", items: ["Upper-body exercises performed seated or lying down are reasonable when transfers are safe.", "Avoid carrying heavy weights across the gym while limping."] },
    { title: "Phase 2", items: ["Begin stable lower-body exercises at effort around 5-6/10.", "Options: box squat or shallow leg press, hamstring curl, hip thrust or bridge, supported hip abduction, light Romanian deadlift, double-leg calf raise.", "Use 2-3 sets of 8-12 reps and leave several reps in reserve."] },
    { title: "Phase 3", items: ["Progress toward goblet squat, split squat, step-up and step-down, conventional or Romanian deadlift, single-leg leg press, loaded standing and seated calf raises.", "Increase load when technique is consistent, pain remains at 0-2/10, and the ankle is unchanged the following morning."] },
    { title: "Phase 4", items: ["Add faster concentric lifting, heavier unilateral exercises, loaded carries, and jumping or running drills relevant to your goals.", "Olympic-lift variations only after landing, ankle mobility, and balance are fully restored.", "Avoid muscular failure during early return because fatigue can reduce foot placement and ankle control."] }
  ],
  weeklySchedule: [
    ["Monday", "Strength A: calf raises, box squat/split squat, band eversion and dorsiflexion, bridge or hip thrust; finish with single-leg balance"],
    ["Tuesday", "Mobility, 15-30 minutes easy bike or walking, clock reaches"],
    ["Wednesday", "Strength B: soleus raises, step-ups, Romanian deadlift, lateral band walk, foot exercises; finish with dynamic balance"],
    ["Thursday", "Recovery: ankle mobility, calf stretching, short easy walk"],
    ["Friday", "Strength A with slightly increased resistance when symptoms are green"],
    ["Saturday", "Longer low-impact cardio plus balance; during Phase 3 add low-volume impact preparation; during Phase 4 use a run or agility session"],
    ["Sunday", "Rest or gentle mobility"]
  ],
  milestones: [
    ["Walking", "10-15 min, near-normal gait", "30 min, normal gait", "30 min brisk walk", "Full training/work exposure"],
    ["Pain", "Rest <=2; walking <=3", "Exercise <=2-3", "0-2 during loading", "0-1 during and over following 24 h"],
    ["Swelling", "Minimal and stable", "No post-walk increase", "No impact-related increase", "No reaction after full training"],
    ["Knee-to-wall", "Improving", "Within about 2 cm of right", "Within 1-2 cm", "Functionally symmetrical"],
    ["Single-leg balance", "10 sec with nearby support", "30-45 sec firm floor", "Dynamic reach >=90% of right", ">=90%, preferably near 95%, with good quality"],
    ["Calf raises", "Seated x20", "Single-leg x12-15", "Single-leg x25 or equal to right", "Loaded endurance and power restored"],
    ["Impact", "None", "None or introductory landing", "Pogos and hop-and-holds tolerated", "Hop tests >=90%; aiming near 95% is prudent with recurrent injury"],
    ["Stability", "No buckling", "No giving way", "No apprehension with hopping", "No giving way during full-speed activity"],
    ["Confidence", "Comfortable walking", "Comfortable stairs and single-leg work", "Confident beginning running", "About 9/10 confidence during intended activity"]
  ],
  bracing: [
    { title: "During ordinary activity", items: ["Wear a lace-up or semirigid brace outside the home, during longer walks, on stairs, on uneven surfaces or crowded environments, and during early lower-body gym sessions.", "Remove it for seated range-of-motion exercises and skin inspection. Do not sleep in it unless specifically instructed."] },
    { title: "Begin weaning when", items: ["Gait is normal.", "Swelling is minimal.", "No sway or giving way for at least one week.", "Stairs and 30-minute walking are well tolerated.", "Start with short periods at home, then short errands, then longer community activity."] },
    { title: "During balance rehab", items: ["A brace may be worn for initial standing exercises when you feel unsafe.", "As control improves, practice selected balance exercises without the brace beside a stable counter."] },
    { title: "During running and higher-risk activity", items: ["Use the brace during the initial running progression and during activities involving jumping, rapid direction changes, uneven terrain, or unpredictable contact.", "With recurrent history, wearing it for higher-risk exercise for at least the first six months after return, or through the first full sport season, is a reasonable conservative strategy.", "Taping can provide similar short-term support when applied correctly, but a reusable brace is usually simpler for regular use."] }
  ],
  prevention: [
    "Calf and soleus strength: two sessions weekly.",
    "Eversion and dorsiflexion strength/endurance: two sessions weekly.",
    "Single-leg balance or multidirectional reach: 10 minutes, two to three times weekly.",
    "Hip strength: split squats, step-downs, lateral walks, and hip hinges twice weekly.",
    "Foot intrinsic exercises: incorporated into warm-ups or balance work.",
    "Landing and change-of-direction exposure: weekly when part of sport or training.",
    "Supportive footwear and a brace during higher-risk activities.",
    "Progressive warm-up: calf raises, ankle rocks, single-leg balance, squats, and low-amplitude hops before running or dynamic training."
  ],
  questions: [
    "What are my measured knee-to-wall dorsiflexion and side-to-side differences?",
    "How does left eversion, toe extension, plantarflexion, and inversion strength compare with the right?",
    "Do examination findings indicate mechanical ligament laxity, functional instability, or both?",
    "What are my baseline Cumberland Ankle Instability Tool and Foot and Ankle Ability Measure scores?",
    "Can we formally measure Star Excursion/Y-Balance performance and calf-raise capacity?",
    "Would talocrural or distal tibiofibular mobilization help the dorsiflexion restriction?",
    "What brace design and weaning schedule best fit my ankle and footwear?",
    "Does the longstanding deep pop and occasional lock require follow-up if it remains after swelling and strength normalize?",
    "What change in symptoms would justify dynamic ultrasound, MRI, or an orthopedic foot-and-ankle consultation?",
    "What objective thresholds should I meet before returning to heavy squats, running, jumping, or change-of-direction activity?"
  ]
};

const checklistTemplates = {
  common: [
    {
      title: "Readiness",
      items: [
        ["symptoms", "Check symptoms", "Pain, swelling, locking, giving way, and next-morning response."],
        ["brace", "Use brace when indicated", "Outdoor activity, longer walks, stairs, uneven surfaces, early gym work, or early running."],
        ["quality", "Keep movement quality green", "Stop or reduce if pain, limp, swelling, catching, or locking increases."]
      ]
    }
  ],
  phase1: [
    {
      title: "Mobility and gait",
      items: [
        ["pumps", "Ankle pumps", "2 sets x 20, 3-5 times daily."],
        ["df-slide", "Seated dorsiflexion slide", "2 x 10 with 2-3-second holds, 2-3 times daily."],
        ["gait", "Gait practice", "3-5 minutes, 2-4 times daily."],
        ["walk", "Short walk bouts", "Stay with only a mild limp and no next-morning increase."]
      ]
    },
    {
      title: "Strength and control",
      items: [
        ["isometrics", "Four-direction isometrics", "5 x 10 seconds each direction, 1-2 times daily."],
        ["heel-raise", "Seated heel raise", "3 x 12, controlled tempo."],
        ["toe-raise", "Seated toe raise", "3 x 15."],
        ["short-foot", "Short-foot exercise", "2 x 8 with 5-second holds."],
        ["weight-shifts", "Standing weight shifts", "2 x 10 forward/back and side-to-side."],
        ["hip", "Bridge or hip abduction", "Use the 3-days-weekly prescription when scheduled."]
      ]
    }
  ],
  phase2: [
    {
      title: "Daily mobility",
      items: [
        ["knee-wall", "Knee-to-wall dorsiflexion", "3 x 10 with 2-3-second holds."],
        ["calf-stretch", "Straight-knee calf stretch", "3 x 30 seconds."],
        ["soleus-stretch", "Bent-knee soleus stretch", "3 x 30 seconds."]
      ]
    },
    {
      title: "Strength and balance",
      items: [
        ["band-df", "Band dorsiflexion", "3 x 12-15 on strength days."],
        ["band-eversion", "Band eversion", "2-3 x 12-15 on strength days."],
        ["heel-raise", "Double-leg heel raise", "3 x 8-15 on strength days."],
        ["single-balance", "Single-leg balance", "3 x 20-30 seconds."],
        ["clock-taps", "Clock taps", "2 rounds x 4-5 directions."],
        ["bike-walk", "Bike or easy walk", "10-20 minutes bike or planned walk as tolerated."]
      ]
    }
  ],
  phase3: [
    {
      title: "Strength",
      items: [
        ["single-heel", "Single-leg heel raise", "3-4 x 6-12, 2-3 days weekly."],
        ["soleus", "Seated soleus raise", "3 x 12-20, 2-3 days weekly."],
        ["eversion-endurance", "Eversion endurance", "3 x 15-25."],
        ["leg-strength", "Split squat, step-up, step-down, or RDL", "Choose from the phase prescription and keep symptoms green."]
      ]
    },
    {
      title: "Balance and impact prep",
      items: [
        ["reach", "Multidirectional reach", "2-3 rounds x 5 reaches in each direction."],
        ["foam", "Foam or folded-towel balance", "3 x 20-30 seconds beside a counter."],
        ["snapdown", "Snap-down to athletic stance", "3 x 5 when brisk walking, calf raises, step-downs, and balance are green."],
        ["line-hops", "Double-leg line hops", "2 x 10 forward/back when impact prep is cleared."],
        ["step-off", "Low step-off and stick", "2-3 x 5 from 10-15 cm when impact prep is cleared."]
      ]
    }
  ],
  phase4: [
    {
      title: "Run and plyometric day",
      items: [
        ["run-session", "Run progression session", "Use the next successful session with at least 48 hours between early runs."],
        ["landing-level", "Plyometric level work", "Complete Level A, B, or C with green symptoms before advancing."],
        ["brace-run", "Brace for higher-risk activity", "Use during early running, jumping, cutting, uneven terrain, or unpredictable activity."],
        ["recovery-check", "Later-day and next-morning check", "Repeat or reduce if pain, gait, swelling, or next-morning symptoms rise."]
      ]
    }
  ],
  prevention: [
    {
      title: "Long-term prevention",
      items: [
        ["calf-soleus", "Calf and soleus strength", "Two sessions weekly."],
        ["ankle-bands", "Eversion and dorsiflexion endurance", "Two sessions weekly."],
        ["balance", "Balance or multidirectional reach", "10 minutes, two to three times weekly."],
        ["hip", "Hip strength", "Split squats, step-downs, lateral walks, and hip hinges twice weekly."],
        ["warmup", "Progressive warm-up", "Calf raises, ankle rocks, balance, squats, and low-amplitude hops."],
        ["brace-risk", "Brace for higher-risk activity", "Use with jumping, cutting, uneven terrain, or sport exposure."]
      ]
    }
  ]
};

const headers = {
  exercises: ["Exercise", "Prescription", "Form and common mistakes", "Regression -> progression"],
  run: ["Session", "Prescription"],
  week: ["Day", "Session"],
  milestones: ["Milestone", "Phase 1 -> 2", "Phase 2 -> 3", "Start running/Phase 4", "Unrestricted return"]
};

const els = {};
let saveTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  collectElements();
  setDefaultDate();
  renderStaticContent();
  bindTracker();
  loadTracker();
  renderChecklist();
});

function collectElements() {
  els.date = document.querySelector("#track-date");
  els.phase = document.querySelector("#phase-select");
  els.checklist = document.querySelector("#checklist");
  els.progressCount = document.querySelector("#progress-count");
  els.progressBar = document.querySelector("#progress-bar");
  els.pain = document.querySelector("#pain-select");
  els.swelling = document.querySelector("#swelling-select");
  els.walk = document.querySelector("#walk-select");
  els.notes = document.querySelector("#notes");
  els.status = document.querySelector("#save-status");
}

function setDefaultDate() {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  const localDate = new Date(today.getTime() - offset * 60000).toISOString().slice(0, 10);
  els.date.value = localDate;
}

function bindTracker() {
  els.date.addEventListener("change", () => {
    loadTracker();
    renderChecklist();
  });
  els.phase.addEventListener("change", () => {
    loadTracker();
    renderChecklist();
  });

  [els.pain, els.swelling, els.walk, els.notes].forEach((field) => {
    field.addEventListener("input", saveTracker);
  });

  document.querySelector("#mark-all").addEventListener("click", () => {
    els.checklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.checked = true;
    });
    saveTracker();
    updateProgress();
  });

  document.querySelector("#reset-day").addEventListener("click", () => {
    els.checklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.checked = false;
    });
    els.pain.value = "";
    els.swelling.value = "";
    els.walk.value = "";
    els.notes.value = "";
    saveTracker();
    updateProgress();
  });

  document.querySelector("#print-page").addEventListener("click", () => window.print());
}

function renderStaticContent() {
  renderSafety();
  renderRules();
  renderPhases();
  renderRunning();
  renderSchedule();
  renderMilestones();
  renderSupport();
  renderQuestions();
}

function renderSafety() {
  const root = document.querySelector("#safety-list");
  root.innerHTML = planData.safety.map((item) => `<div class="alert-card">${escapeHtml(item)}</div>`).join("");
}

function renderRules() {
  const root = document.querySelector("#rules-content");
  root.innerHTML = `
    <div class="content-copy">
      ${paragraphs(planData.rulesIntro)}
      <div class="mini-grid">
        ${planData.responseRules.map((rule) => `
          <article class="rule-card ${rule.tone}">
            <h3>${rule.response}</h3>
            <p><strong>Meaning:</strong> ${escapeHtml(rule.meaning)}</p>
            <p><strong>Adjustment:</strong> ${escapeHtml(rule.adjustment)}</p>
          </article>
        `).join("")}
      </div>
      <details>
        <summary>Equipment</summary>
        <div>${list(planData.equipment)}</div>
      </details>
      <details>
        <summary>First 24-72 hours or symptom flare</summary>
        <div>
          ${list(planData.earlyCare)}
          <p>Early supported weight bearing and structured therapeutic exercise are generally recommended. Extended immobilization is mainly considered for severe sprains and is usually limited.</p>
        </div>
      </details>
    </div>
  `;
}

function renderPhases() {
  const root = document.querySelector("#phase-cards");
  root.innerHTML = planData.phases.map((phase) => `
    <article class="phase-card" id="${phase.id}-section">
      <header>
        <div>
          <p class="kicker">${phase.phase}</p>
          <h3>${escapeHtml(phase.title)}</h3>
          <p class="lead">${escapeHtml(phase.subtitle)}</p>
        </div>
        <span class="phase-pill">${phase.phase.replace("Phase ", "P")}</span>
      </header>
      <div class="phase-body">
        <div class="phase-columns">
          <div>
            <h4>Goals</h4>
            ${list(phase.goals, "plain-list")}
          </div>
          <div>
            <h4>${escapeHtml(phase.criteriaTitle)}</h4>
            ${list(phase.criteria, "criteria-list")}
          </div>
        </div>
        <div class="callout">${escapeHtml(phase.dosage)}</div>
        ${phase.note ? `<p>${escapeHtml(phase.note)}</p>` : ""}
        ${phase.details.map((detail) => `
          <details>
            <summary>${escapeHtml(detail.title)}</summary>
            <div>${paragraphs(detail.text)}</div>
          </details>
        `).join("")}
        ${phase.exercises ? `
          <details>
            <summary>${phase.phase} exercises</summary>
            <div>${table(headers.exercises, phase.exercises)}</div>
          </details>
        ` : ""}
      </div>
    </article>
  `).join("");
}

function renderRunning() {
  const root = document.querySelector("#running-content");
  root.innerHTML = `
    <div class="content-copy">
      <div class="info-card">
        <h3>Conservative return-to-running progression</h3>
        <p>Prerequisites are the Phase 3 criteria. Use a flat, predictable surface, supportive shoes, and a brace initially. Keep the jogging pace conversational.</p>
      </div>
      ${table(headers.run, planData.runProgression)}
      <div class="mini-grid">
        ${planData.gym.map((section) => `
          <article class="info-card">
            <h3>${escapeHtml(section.title)}</h3>
            ${list(section.items)}
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function renderSchedule() {
  const root = document.querySelector("#schedule-content");
  root.innerHTML = `
    <div class="content-copy">
      <p>This schedule fits Phases 2-3. Use Phase 1 exercises in place of advanced work until the relevant criteria are met. Daily mobility usually requires 8-12 minutes. Balance work can be split into brief 5-10-minute sessions.</p>
      ${table(headers.week, planData.weeklySchedule)}
    </div>
  `;
}

function renderMilestones() {
  const root = document.querySelector("#milestone-content");
  root.innerHTML = `
    <div class="content-copy">
      <p>Formal return testing can include Y-Balance or Star Excursion testing, strength testing, single-hop, triple-hop, crossover-hop, and timed-hop testing. Mass General uses at least 90% involved-side performance for balance and hop testing at return to activity; recurrent history supports aiming toward the upper end of symmetry while also judging landing quality.</p>
      <p>The PAASS return-to-sport framework assesses pain, ankle range/strength/endurance/power, confidence and readiness, sensorimotor control, and sport or functional performance.</p>
      ${table(headers.milestones, planData.milestones)}
    </div>
  `;
}

function renderSupport() {
  const root = document.querySelector("#support-content");
  root.innerHTML = `
    <div class="content-copy">
      <div class="mini-grid">
        ${planData.bracing.map((section) => `
          <article class="info-card">
            <h3>${escapeHtml(section.title)}</h3>
            ${list(section.items)}
          </article>
        `).join("")}
      </div>
      <details open>
        <summary>Long-term prevention plan</summary>
        <div>${list(planData.prevention)}</div>
      </details>
      <p>External support should accompany strengthening and proprioceptive work. The clinical practice guideline advises against using a brace or tape as the sole treatment for chronic ankle instability.</p>
    </div>
  `;
}

function renderQuestions() {
  document.querySelector("#questions-content").innerHTML = list(planData.questions, "criteria-list");
}

function renderChecklist() {
  const phase = els.phase.value;
  const groups = [
    ...checklistTemplates.common,
    ...checklistTemplates[phase],
    scheduleGroupForDate(phase, els.date.value)
  ].filter(Boolean);
  const saved = getSavedTracker();
  const checks = saved.checks || {};

  els.checklist.innerHTML = groups.map((group) => `
    <section class="check-group">
      <h3>${escapeHtml(group.title)}</h3>
      <div class="check-items">
        ${group.items.map(([id, label, helper]) => {
          const key = `${phase}:${id}`;
          const checked = checks[key] ? "checked" : "";
          return `
            <label class="check-item">
              <input type="checkbox" data-check-id="${escapeHtml(key)}" ${checked}>
              <span>
                <strong>${escapeHtml(label)}</strong>
                <small>${escapeHtml(helper)}</small>
              </span>
            </label>
          `;
        }).join("")}
      </div>
    </section>
  `).join("");

  els.checklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
    box.addEventListener("change", () => {
      saveTracker();
      updateProgress();
    });
  });

  updateProgress();
}

function scheduleGroupForDate(phase, value) {
  if (!["phase2", "phase3", "phase4"].includes(phase) || !value) return null;
  const date = new Date(`${value}T12:00:00`);
  const day = date.getDay();
  const row = planData.weeklySchedule[(day + 6) % 7];
  if (!row) return null;
  return {
    title: `Sample schedule: ${row[0]}`,
    items: [["weekly-session", row[1], phase === "phase4" ? "Use this only when it matches Phase 4 running or agility criteria." : "Use Phase 1 substitutions until criteria are met."]]
  };
}

function trackerKey() {
  return `pt-rehab-plan:${els.date.value}:${els.phase.value}`;
}

function getSavedTracker() {
  try {
    return JSON.parse(localStorage.getItem(trackerKey()) || "{}");
  } catch {
    return {};
  }
}

function loadTracker() {
  const saved = getSavedTracker();
  els.pain.value = saved.pain || "";
  els.swelling.value = saved.swelling || "";
  els.walk.value = saved.walk || "";
  els.notes.value = saved.notes || "";
}

function saveTracker() {
  const checks = {};
  els.checklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
    checks[box.dataset.checkId] = box.checked;
  });

  const payload = {
    pain: els.pain.value,
    swelling: els.swelling.value,
    walk: els.walk.value,
    notes: els.notes.value,
    checks,
    savedAt: new Date().toISOString()
  };
  localStorage.setItem(trackerKey(), JSON.stringify(payload));
  updateSaveStatus();
}

function updateSaveStatus() {
  clearTimeout(saveTimer);
  els.status.textContent = "Saved locally";
  saveTimer = setTimeout(() => {
    els.status.textContent = "Saved locally";
  }, 800);
}

function updateProgress() {
  const boxes = Array.from(els.checklist.querySelectorAll('input[type="checkbox"]'));
  const total = boxes.length;
  const complete = boxes.filter((box) => box.checked).length;
  const percent = total ? Math.round((complete / total) * 100) : 0;
  els.progressCount.textContent = `${complete}/${total}`;
  els.progressBar.style.width = `${percent}%`;
}

function table(headings, rows) {
  return `
    <div class="table-wrap">
      <table class="plan-table">
        <thead>
          <tr>${headings.map((heading) => `<th>${escapeHtml(heading)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows.map((row) => `
            <tr>
              ${row.map((cell, index) => `<td data-label="${escapeHtml(headings[index])}">${escapeHtml(cell)}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function list(items, className = "plain-list") {
  return `<ul class="${className}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function paragraphs(items) {
  return items.map((item) => `<p>${escapeHtml(item)}</p>`).join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
