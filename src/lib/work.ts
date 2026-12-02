import { PORTFOLIO_CATEGORY_LABELS } from "@/lib/site";

export type WorkProjectContent = {
  summary: string;
  overview: [string, string];
  highlights: string[];
  quote: { text: string; author: string; source: string };
  projectType: string;
};

export const WORK_PROJECT_CONTENT: Record<number, WorkProjectContent> = {
  1: {
    summary:
      "A fresh mow, crisp edges and a tidy garden bed — the fortnightly care that keeps a front verge looking loved.",
    overview: [
      "This verge had lost its shape: the lawn was pushing over the kerb and the garden bed beside it had filled with grass runners. The fix was a full mow with clean edging along every boundary, then a tidy-up of the bed and a fresh line against the street.",
      "Regular mowing and edging does more than keep a garden neat. Cutting at the right height keeps the lawn healthy, edging stops runners creeping into beds, and a sharp boundary instantly lifts the whole frontage.",
    ],
    highlights: [
      "Lawn mowed and edged to a crisp line",
      "Garden bed cleaned up along the verge",
      "Clippings and green waste removed",
      "Frontage ready for the street",
    ],
    quote: {
      text: "Nicky does lawn mowing, edging, and meticulous hand weeding — handling it all with great care. She whipped my verge into shape.",
      author: "Jess",
      source: "Google review",
    },
    projectType: "Mowing, edging & verge care",
  },
  2: {
    summary:
      "An overgrown garden bed brought back to a clean edge along the paving in Thornlie.",
    overview: [
      "The garden bed here had spread across the paving, with weeds and tangled groundcover swallowing the edge. Nicky hand-weeded the bed, cut the plants back off the path and re-established a clean line between garden and paving.",
      "Hand weeding matters on beds like this — pulling the roots out rather than spraying means the bed stays clean for longer and the surrounding plants are left untouched.",
    ],
    highlights: [
      "Hand weeded along the full garden edge",
      "Plants trimmed back off the paving",
      "Clean, defined boundary restored",
      "Green waste taken away",
    ],
    quote: {
      text: "It's so great having a local Byford female gardener. Nicky is trustworthy, caring, very honest, and wonderful with communication.",
      author: "Jess",
      source: "Google review",
    },
    projectType: "Garden maintenance",
  },
  3: {
    summary:
      "A full whipper-snip of knee-high weeds down to bare ground — the reset that makes maintenance possible again.",
    overview: [
      "When a yard gets away, the first step is always a cut-back. Whipper snipping takes the long grass and weeds down to ground level so the block can be properly assessed and kept on top of from there.",
      "This is the kind of work that comes with big blocks, vacant properties and end-of-season growth. Everything is cut down, raked and cleared, leaving a blank canvas for regular care.",
    ],
    highlights: [
      "Overgrown weeds cut back to ground level",
      "Full yard raked and cleared",
      "Rubbish and green waste removed",
      "Property ready for ongoing care",
    ],
    quote: {
      text: "She spent two days whipper snipping all the knee-high weeds and grass right down to the ground. A truly thorough yard cleanup all around!",
      author: "Peter Gunt",
      source: "Google review",
    },
    projectType: "Overgrown yard clear-out",
  },
  4: {
    summary:
      "A heavy tree limb safely removed and the area left clear in Leeming — space and light back in the garden.",
    overview: [
      "This backyard had been overtaken by a large limb that was crowding the garden and blocking light. The limb was removed, the surrounding growth tidied, and the garden cleared and raked so the lawn area could breathe again.",
      "Tree work is planned carefully: the right cuts, safe working space, and a full clean-up afterwards so the yard is usable the same day.",
    ],
    highlights: [
      "Large limb removed safely",
      "Surrounding growth tidied",
      "Garden floor cleared and raked",
      "Green waste removed",
    ],
    quote: {
      text: "Nicky is the epitome of what it means to be a woman about her business. She took on my brother's yard at short notice and managed to slot in a mountain of work.",
      author: "Morgan Stevens",
      source: "Google review",
    },
    projectType: "Tree work & garden clearance",
  },
  5: {
    summary:
      "A complete garden bed set-up in Armadale — fresh soil, natives planted, rocks placed and mulch laid.",
    overview: [
      "The brief was a garden that looks good and needs less water: a clean brick-edged bed, native plants suited to the local soil, stone edging along the front and a generous layer of mulch to lock in moisture.",
      "Native planting is where Armadale gardens really shine. Once established, local species handle the hot, dry summers with far less watering than lawn or thirsty imports — and they bring the birds back.",
    ],
    highlights: [
      "Bed prepared with fresh soil",
      "Waterwise native plants installed",
      "Stone edging placed along the front",
      "Mulched for moisture and weed control",
    ],
    quote: {
      text: "Nicky has just completed a major update of our native garden. Pruning, clean up, replanting — very professional, diligent, reliable and friendly.",
      author: "Graham Holman",
      source: "Google review",
    },
    projectType: "Garden makeover & native planting",
  },
  6: {
    summary:
      "A native garden bed refreshed with fresh mulch and low-water plants in Maddington.",
    overview: [
      "This established native bed had dried out and thinned over summer. The old growth was cut back, the bed weeded and a fresh layer of mulch worked through so the remaining plants could recover.",
      "A good mulch top-up is the cheapest garden care there is: it cools the soil, holds moisture and keeps weeds down. Around Armadale, late spring is the ideal time — before the heat sets in.",
    ],
    highlights: [
      "Native plants cut back and tidied",
      "Garden bed weeded by hand",
      "Fresh mulch laid across the bed",
      "Waterwise planting retained",
    ],
    quote: {
      text: "We would highly recommend Nicky to anyone looking at tidying up or improving their gardens.",
      author: "Pat Withers",
      source: "Google review",
    },
    projectType: "Native bed refresh & mulching",
  },
  7: {
    summary:
      "An end-of-lease garden tidy-up that turned a stressed backyard back into a clean, presentable space.",
    overview: [
      "Moving out is stressful enough without a garden holding up the bond. This yard had long grass, fallen branches and overgrown beds. Everything was mowed, whipper snipped, weeded and raked in one visit.",
      "End-of-lease tidy-ups are one of Nicky's most requested jobs — and the checklist is simple: lawns cut, edges clean, beds weeded, paths clear and all green waste removed.",
    ],
    highlights: [
      "Lawn mowed and edged",
      "Beds and paths weeded",
      "Branches and green waste cleared",
      "Property left inspection-ready",
    ],
    quote: {
      text: "Quick to contact and come out for a quote, her price was fantastic and her work was flawless… an amazing human being.",
      author: "Sarah Naude",
      source: "Google review",
    },
    projectType: "End-of-lease clean-up",
  },
  8: {
    summary:
      "A run of street-side hedging cut back to clear the footpath — safe, tidy and easier to keep.",
    overview: [
      "Hedges along a footpath have to be kept clear for pedestrians, and this run had grown out across the walkway. Nicky trimmed the hedges back to a clean face, shaped the tops and cleared all the cuttings.",
      "Footpath clearance is important for safety, especially on corners where visibility matters. Regular trimming keeps a hedge shaped instead of letting it bolt and need a heavy cut-back.",
    ],
    highlights: [
      "Hedges trimmed back off the footpath",
      "Tops shaped to a consistent line",
      "All cuttings removed",
      "Walkway safe and clear",
    ],
    quote: {
      text: "Always turns up when she books a time in for you and goes above and beyond with her gardening services.",
      author: "Lyndell Stinson",
      source: "Google review",
    },
    projectType: "Hedge trimming & footpath clearance",
  },
  9: {
    summary:
      "Stone paving pressure cleaned back to its original colour — years of grime lifted in one pass.",
    overview: [
      "This crazy-paving path was dark with algae and dirt. A high-pressure clean brought the stone back to its warm natural colour and lifted the grime out of every joint and crevice.",
      "Pressure cleaning is a simple, satisfying way to refresh paths, driveways, patios and retaining walls — and it doesn't cost a new garden to do it.",
    ],
    highlights: [
      "Stone paving pressure cleaned",
      "Grime and algae lifted from joints",
      "Original colour restored",
      "Path ready for summer",
    ],
    quote: {
      text: "Nicky worked her magic on our terribly out of hand garden into a very manageable one making life for us oldies so much better.",
      author: "Gail Goodrick",
      source: "Google review",
    },
    projectType: "Pressure cleaning",
  },
  10: {
    summary:
      "A big shrub trimmed and pruned back into shape — more light, more lawn, better use of the yard.",
    overview: [
      "This native shrub had outgrown its corner, shading the lawn and crowding the garden. It was selectively pruned to bring it back into shape rather than cut flat, so it stays healthy and keeps its natural form.",
      "Good pruning isn't just cutting back — it's knowing which limbs to take, where to make the cut and how much to leave. Done right, a shrub comes back stronger and the garden gains space and light.",
    ],
    highlights: [
      "Selective pruning, not a flat cut-back",
      "Overgrowth cleared from the garden bed",
      "Lawn reclaimed around the shrub",
      "Growth left healthy and shaped",
    ],
    quote: {
      text: "She works hard, always leaves the area neat and tidy and interacts with us about requirements. Nicky is knowledgeable and so helpful.",
      author: "Pat Withers",
      source: "Google review",
    },
    projectType: "Trimming & pruning",
  },
  11: {
    summary:
      "A courtyard garden bed re-mulched and planted up with fresh greenery.",
    overview: [
      "This small courtyard bed needed a lift: the old mulch was spent, the bed was sparse and the plants looked tired. Nicky cleaned the bed out, planted fresh bushline shrubs and finished with clean brown mulch and rounded hedges.",
      "Small spaces respond beautifully to a refresh like this. New mulch, a trimmed shape or two and a handful of plants can transform a courtyard in a single afternoon.",
    ],
    highlights: [
      "Bed cleared and fresh plants added",
      "Rounded shrubs trimmed into shape",
      "New brown mulch laid",
      "Courtyard instantly refreshed",
    ],
    quote: {
      text: "Nicky always leaves the area neat and tidy and interacts with us about requirements. We would highly recommend Nicky.",
      author: "Pat Withers",
      source: "Google review",
    },
    projectType: "Courtyard planting & mulching",
  },
  12: {
    summary:
      "A narrow side passage cleared of debris and weeds, restoring safe access between fences.",
    overview: [
      "The gap between two fences had collected leaf litter, branches and weeds until it was impassable. Nicky cleared everything out, cut back the growth and raked the passage to bare ground.",
      "Side access gets forgotten until a fence needs repairing or a bin needs moving. Clearing it early stops the buildup turning into a bigger job — and keeps the space usable.",
    ],
    highlights: [
      "Overgrown side passage cleared",
      "Leaf litter and branches removed",
      "Ground raked back to bare earth",
      "Safe access restored",
    ],
    quote: {
      text: "She has got my garden back under control. Thank you so much 💓",
      author: "Carmel Linden",
      source: "Google review",
    },
    projectType: "Side access clearance",
  },
};

export function getWorkProject(item: {
  id: number;
  title: string;
  category: string;
}): WorkProjectContent {
  const content = WORK_PROJECT_CONTENT[item.id];
  if (content) return content;

  const categoryLabel = PORTFOLIO_CATEGORY_LABELS[item.category] ?? "Garden work";

  return {
    summary: `${item.title} is a recent ${categoryLabel.toLowerCase()} project completed by Nicky around Armadale and Perth's south-east.`,
    overview: [
      "Every job starts with a friendly site visit, a clear scope and a plan for the garden — long before the tools come out.",
      "Nicky stays involved from the first quote through to the final tidy-up, so the person you talk to is the person in your garden.",
    ],
    highlights: [
      "Owner-led site visit and quote",
      "Careful, hand-done garden work",
      "Clean site and tidy finish",
    ],
    quote: {
      text: "I can't recommend Nicky enough. Nicky is trustworthy, caring, very honest, and wonderful with communication.",
      author: "Jess",
      source: "Google review",
    },
    projectType: categoryLabel,
  };
}
