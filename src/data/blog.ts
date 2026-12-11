import type { BlogInterface } from "../types/blogInterface";

const AUTHORS = {
    Ian: "Ian dooley",
    Urvesh: "Urvesh Ghelani",
    Vince: "Vince Fleming",
    Eric: "Eric Edwan",
    Jakie: "Jakie Neckos"
};

export const posts: BlogInterface[] = [
    {
        slug: "why-every-home-deserves-a-garden",
        group: "popular",
        author: AUTHORS.Ian,
        date: "29/07/2025",
        read: "5 min",
        title: "Why Every Home Deserves a Garden",
        excerpt:
            "A garden adds colour, fresh air and calm to any home, no matter how small the space is …",
        body: [
            "A garden is more than decoration. It cools the air, welcomes birds and bees, and gives families a place to slow down.",
            "Even a balcony with a few pots can change how a home feels. Start small, choose plants that suit your light, and grow from there.",
            "A professional gardener can help you plan the space, pick the right plants and keep everything healthy through every season.",
        ],
    },
    {
        slug: "flowers-that-bring-colour-to-any-space",
        group: "featured",
        author: AUTHORS.Jakie,
        date: "29/07/2025",
        read: "5 min",
        title: "Flowers That Bring Colour to Any Space",
        excerpt:
            "From roses to marigolds, the right flowers can lift the mood of any garden, terrace or entrance …",
        body: [
            "Flowers are the quickest way to add life to a space. Pick a mix of bloom times so something is always in colour.",
            "Marigolds, petunias and roses grow well in many parts of Dubai, United Arab Emirates and need little more than sun and regular watering.",
            "Group plants with similar needs together. It saves water and keeps the bed looking tidy.",
        ],
    },
    {
        slug: "why-green-spaces-matter",
        group: "featured",
        author: AUTHORS.Vince,
        date: "29/07/2025",
        read: "5 min",
        title: "Why Green Spaces Matter for Every Community",
        excerpt:
            "Parks and gardens clean the air, calm the mind and bring neighbours together …",
        body: [
            "Green spaces lower heat in busy cities and give people a free place to rest and meet.",
            "Studies link time in nature with lower stress and better sleep. Even short visits help.",
            "Hotels, schools and offices can all gain from well-kept gardens that make guests and staff feel welcome.",
        ],
    },
    {
        slug: "how-to-detox-your-life-naturally",
        group: "recent",
        author: AUTHORS.Ian,
        date: "29/07/2025",
        read: "5 min",
        title: "How to Detox Your Life Naturally With Everyday Habits",
        excerpt:
            "Detoxing isn’t just about green juices and diets. A real detox involves cleansing your environment, …",
        body: [
            "A real detox starts with your surroundings. Fresh air, clean water and time outdoors do more than any quick fix.",
            "Houseplants and a small garden bring nature closer. Tending them gives you a daily reason to step away from screens.",
            "Small habits repeat well. Water your plants each morning, walk barefoot on grass, and eat what you grow when you can.",
        ],
    },
    {
        slug: "happiness-is-homemade-and-homegrown",
        group: "recent",
        author: AUTHORS.Urvesh,
        date: "29/07/2025",
        read: "5 min",
        title: "Happiness is Homemade — and Homegrown",
        excerpt:
            "True happiness often lies in simple joys — like seeing a seed sprout, harvesting your own vegetables, …",
        body: [
            "Few things match the joy of watching a seed turn into a plant you planted yourself.",
            "A raised bed or a few pots of tomatoes, chillies and herbs is enough to start. The harvest tastes better because you grew it.",
            "Gardening also teaches patience. Each season brings a new lesson and a new reward.",
        ],
    },
    {
        slug: "how-mindfulness-and-gardening-go-hand-in-hand",
        group: "recent",
        author: AUTHORS.Eric,
        date: "29/07/2025",
        read: "5 min",
        title: "How Mindfulness and Gardening Go Hand in Hand",
        excerpt:
            "In a fast-paced world, mindfulness is the anchor that brings us back to the present. And there’s no better place …",
        body: [
            "Gardening asks for your full attention. Pulling weeds, pruning and watering all pull you into the present moment.",
            "The slow pace of plants is a useful reminder. Growth takes time, and you cannot rush it.",
            "Try ten quiet minutes in the garden each day. Notice the smell of soil, the colour of leaves and the sounds around you.",
        ],
    },
    {
        slug: "why-gardening-services-are-the-future-of-urban-living",
        group: "recent",
        author: AUTHORS.Urvesh,
        date: "29/07/2025",
        read: "5 min",
        title: "Why Gardening Services Are the Future of Urban Living",
        excerpt:
            "With shrinking open spaces and busier schedules, urban dwellers are turning to gardening professionals …",
        body: [
            "City homes have less space and owners have less time. Professional gardeners fill that gap.",
            "A service can design a balcony garden, set up irrigation and visit on a schedule so plants stay healthy.",
            "For hotels, restaurants and offices, a well-kept garden also builds a better first impression.",
        ],
    },
    {
        slug: "green-is-the-new-lifestyle",
        group: "recent",
        author: AUTHORS.Ian,
        date: "29/07/2025",
        read: "5 min",
        title: "Green is the New Lifestyle – Embrace the Garden Life",
        excerpt:
            "Gardening is more than a weekend activity — it’s a lifestyle choice. It’s about living closer to nature, …",
        body: [
            "A green lifestyle is built from small choices: growing some of your food, saving water and choosing local plants.",
            "A garden gives the whole family a shared project. Children learn where food comes from and adults get time outside.",
            "Start with one corner. Add a little each season and let the space grow with you.",
        ],
    },
    {
        slug: "plants-natures-timeless-gift",
        group: "recent",
        author: AUTHORS.Vince,
        date: "29/07/2025",
        read: "5 min",
        title: "Plants: Nature’s Timeless Gift for a Healthier, Happier Life",
        excerpt:
            "Plants are more than just decorative green companions — they’re living tools for a healthier, …",
        body: [
            "Plants freshen indoor air, soften harsh rooms and give a sense of calm.",
            "Easy choices like money plant, snake plant and aloe vera survive busy schedules and low light.",
            "A potted plant also makes a lasting gift. It grows, changes and keeps reminding someone you care.",
        ],
    },
];
