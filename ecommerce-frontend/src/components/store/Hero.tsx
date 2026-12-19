import Container from "../common/Container";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

const benefits = [
  {
    icon: "IconTruck",
    title: "Free Delivery",
    description: "On orders above ₹499",
  },
  {
    icon: "IconShieldCheck",
    title: "Secure Payments",
    description: "100% safe & secure",
  },
  {
    icon: "IconRefresh",
    title: "Easy Returns",
    description: "7-day return policy",
  },
  {
    icon: "IconHeadset",
    title: "24/7 Support",
    description: "We're always here",
  },
];

interface IHeroProps {
  image?: string;
}

const Hero = ({
  image = "/public/banners/banner1.jpg",
}: IHeroProps) => {
  return (
    <>
      <section className="bg-surface-secondary">
          <div className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#EEDDD0] sm:min-h-[460px] lg:min-h-[490px]">
            <img
              src={image}
              alt="CartAxis shopping collection"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#F3E7DC]/95 via-[#F3E7DC]/75 to-transparent" />

            <div className="max-w-2xl px-6 py-12 sm:px-10 lg:px-14">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/60 px-4 py-2 text-xs font-semibold text-primary">
                <Icon name="IconSparkles" size={16} />
                All Your Shopping, One Destination
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Shop Everything
                <span className="block text-primary">
                  in One Place
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-text-secondary sm:text-base">
                From fashion and electronics to home, beauty and more —
                discover a world of products at CartAxis.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => {
                    window.location.href = "/shop";
                  }}
                >
                  Shop Now
                  <Icon name="IconArrowRight" size={19} />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/40 bg-white/50"
                  onClick={() => {
                    window.location.href = "/deals";
                  }}
                >
                  Explore Deals
                </Button>
              </div>
            </div>

            {/* Slider indicators - visual only for now */}
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/30" />
            </div>
          </div>
      </section>

      {/* Shopping Benefits */}
      <section className="py-7 sm:py-9 bg-surface-secondary">
        <Container>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex items-center gap-3"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Icon
                    name={benefit.icon as any}
                    size={23}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Hero;