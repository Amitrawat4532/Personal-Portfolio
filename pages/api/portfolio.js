const portfolio = [
    {
        id: 0,
        projectName: "LuvPress",
        url: "https://luvpress.in/",
        image: "projects/luvpressdesktop.png",
        projectDetail: "E-commerce Website",
        technologiesUsed: [
            {
                tech: "Next JS"
            },
            {
                tech: "WordPress Backend"
            },
            {
                tech: "TailwindCSS"
            },
        ]
    },
    {
        id: 1,
        projectName: "SimplyInked",
        url: "https://simplyinked.com/",
        image: "projects/simplyink.png",
        projectDetail: "Tattoo Studio Website",
        technologiesUsed: [
            {
                tech: "Shopify"
            },
        ]
    },
    {
        id: 2,
        projectName: "NRP Ayurveda",
        url: "https://nrpayurveda.com/",
        image: "projects/nrp.png",
        projectDetail: "Ayurveda Store",
        technologiesUsed: [
            {
                tech: "WordPress"
            },
        ]
    },
    {
        id: 3,
        projectName: "Baith rlgn",
        url: "https://www.baithrgn.com/",
        image: "projects/baith.png",
        projectDetail: "SWIMBAIT ENTERTAINMENT",
        technologiesUsed: [
            {
                tech: "Shopify"
            },
        ]
    },
    {
        id: 4,
        projectName: "Rafa India",
        url: "https://www.rafaindia.in/",
        image: "projects/rafaindia.png",
        projectDetail: "FootBall Academy",
        technologiesUsed: [
            {
                tech: "NEXT JS"
            },
            {
                tech: "TailwindCSS"
            },
        ]
    },
   
    {
        id: 5,
        projectName: "ParmaAcademy",
        url: "https://parmaacademy.com/",
        image: "projects/parma.png",
        projectDetail: "Parma Academy, stands for academic excellence and personality development, based on the ideologies of Vedas and Epics.",
        technologiesUsed: [
            {
                tech: "Next JS"
            },
            {
                tech: "REST API's"
            },
            {
                tech: "TailwindCSS"
            },
        ]
    },
    {
        id: 6,
        projectName: "Adwso.org",
        url: "https://adwso.org/",
        image: "projects/adwso.png",
        projectDetail: "We gather voluntary contributions to help schools and other non-profit organizations.",
        technologiesUsed: [
            {
                tech: "WordPress"
            }
        ]
    },
    {
        id: 7,
        projectName: "Earpods Pro",
        url: "https://applegsap.vercel.app/",
        image: "projects/earpods.png",
        projectDetail: "Animation",
        technologiesUsed: [
            {
                tech: "Next JS"
            },
            {
                tech: "Tawilwind CSS"
            },
            {
                tech: "GSAP"
            },
        ]
    },
   ]
export default function handler(req, res) {
    res.status(200).json(portfolio)
}
