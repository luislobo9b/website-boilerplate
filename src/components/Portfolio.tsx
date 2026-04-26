const portfolioItems = [
  {
    title: "Web design & development",
    text: "Great web design and development isn't just about aesthetics—it's about delivering real, measurable results. Our user-focused and results-driven approach ensures every website we create is not only visually stunning but also tailored to engage your audience and generate revenue. By combining beautiful design, solid strategy and effective marketing principles, we craft websites that convert visitors into loyal customers.",
    list: ["Web development", "Web design", "UX & UI design"],
    image: "Web design CMS and DXP",
    imgName: "1.jpg",
  },
  {
    title: "Web applications",
    text: "In today's working environment, web applications, or web apps for short, are ubiquitous, helping businesses solve various challenges. From entirely new product ideas to digitally transforming internal processes or legacy systems, we can help.",
    list: ["React.js", "Next.js", "Node.js", "Laravel", "Javascript"],
    image: "Web app development",
    imgName: "2.jpg",
  },
  {
    title: "Mobile applications",
    text: "We develop for iOS Apple and Android devices, phones and tablets. With a range of technology options including native, cross platform and hybrid mobile applications, we deliver modern, intuative apps that engage. We'll guide you through the process of delivering first class apps from conception to app store.",
    list: ["iOS apps", "Android apps", "Hybrid apps"],
    image: "Mobile app development",
    imgName: "3.jpg",
  },
  {
    title: "UX/UI & Product design",
    text: "Our strategic approach to UX/UI design goes beyond aesthetics; we combine human-centred design principles, creative prowess and business analysis to ensure that every part of your product contributes to your success. From the initial wireframes and prototypes to the final interfaces, we provide a route to success and exceptional customer experiences.",
    list: ["UX & UI design services"],
    image: "User experience design",
    imgName: "4.jpg",
  },
  {
    title: "Discovery & Strategy",
    text: "Kickstart your product's success with a discovery process tailored to your unique needs. Whether you're building on an existing idea or starting from scratch, our team is here to guide you. We'll work closely with you to understand your vision, goals, and what drives your business forward.",
    list: ["Discovery phase"],
    image: "Discovery and strategy",
    imgName: "5.jpg",
  },
]

function Portfolio() {
  return (
    <section
      data-slot="portfolio"
      className="container mx-auto prose grid w-full max-w-full"
    >
      {portfolioItems.map(({ title, text, list, image, imgName }) => (
        <div
          key={title}
          data-slot="portfolio-item"
          className="container prose grid grid-cols-1 gap-10 md:grid-cols-2"
        >
          <div className="grid place-items-center">
            <div>
              <div>
                <div className="w-full md:w-[90%]">
                  <h1 className="text-balance">{title}</h1>
                  <p className="text-justify">{text}</p>
                </div>
              </div>
              <ul>
                {list.map((listItem) => (
                  <li key={listItem}>{listItem}</li>
                ))}
              </ul>
            </div>
          </div>
          <img
            src={`/portfolio/${imgName}`}
            alt={image}
            className="rounded-md"
          />
        </div>
      ))}
    </section>
  )
}

export { Portfolio }
