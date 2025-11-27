import MarqueeAlongSvgPath from "./fancy/blocks/marquee-along-svg-path"
import Letter3DSwap from "./fancy/text/letter-3d-swap"

const path = "M-200 300 C 400 50, 1200 550, 2000 300"

export  function Timeline() {
  return (
    <div>
      <Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-5xl text-white">TIMELINE</Letter3DSwap>
      <div className="w-dvw h-[10px] flex justify-start items-center">
        <MarqueeAlongSvgPath
          path={path}
          baseVelocity={6}
          slowdownOnHover={true}
          draggable={true}
          repeat={2}
          dragSensitivity={0.1}
          className="-left-24 sm:-left-32 top-32 scale-60 sm:scale-100"
          grabCursor
        >
        {imgs.map((img, i) => (
          <div
            key={i}
            className="w-21 pl-2 h-full hover:scale-150 duration-300 ease-in-out"
          >
            <img
              src={img.src}
              alt={`Example ${i}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
        </MarqueeAlongSvgPath>
    </div>
    </div>
  )
}

const imgs = [
  {
    src: "https://image.tmdb.org/t/p/original/dMc96Rn0XutMaIYJNwkJ5yO9oTh.jpg",
    link: "https://www.instagram.com/p/DCOl6YTS85e/?igsh=MXNvdHhyczl1djJ6ZA%3D%3D",
  },
  {
    src: "https://lonelygod91.wordpress.com/wp-content/uploads/2018/05/hulkposter.jpg",
    link: "https://www.instagram.com/p/C4RTJvVpP4R/?igsh=MWZwOTNlYTVodGszMw%3D%3D",
  },
  {
    src: "https://c7.alamy.com/comp/RR5MCR/iron-man-2-2010-directed-by-jon-favreau-and-starring-robert-downey-jr-mickey-rourke-and-gwyneth-paltrow-RR5MCR.jpg",
    link: "https://pangrampangram.com/products/mori",
  },
  {
    src: "https://c7.alamy.com/comp/2JH2PYB/chris-hemsworth-poster-thor-2011-2JH2PYB.jpg",
    link: "https://www.sergidelgado.com/selected-work/ampersand",
  },
  {
    src: "https://c7.alamy.com/comp/MJ2BRM/captain-america-the-first-avenger-2011-directed-by-joe-johnston-and-starring-chris-evans-hugo-weaving-and-sebastian-stan-steve-rogers-is-genetically-enhanced-and-takes-on-hydras-red-skull-MJ2BRM.jpg",
    link: "https://www.instagram.com/p/C40XmANsoe_/?igsh=MXFlZGx4cmw3ZW1qYw%3D%3D",
  },
  {
    src: "https://c7.alamy.com/comp/FXEAGB/avengers-assemble-2012-directed-by-joss-whedon-and-starring-robert-FXEAGB.jpg",
    link: "https://abduzeedo.com/super-stylish-type-explorations",
  },
  {
    src: "https://c7.alamy.com/comp/MJ2BK7/iron-man-3-2013-directed-by-shane-black-and-starring-robert-downey-jr-guy-pearce-and-gwyneth-paltrow-things-get-personal-when-tony-stark-is-targeted-by-the-malicious-mandarin-photograph-of-an-original-2013-us-one-sheet-poster-editorial-use-only-credit-bfa-walt-disney-studios-MJ2BK7.jpg",
    link: "https://www.instagram.com/p/CrhdrGjr9yK/?igshid=MTc4MmM1YmI2Ng%3D%3D",
  },
  {
    src: "https://c7.alamy.com/comp/2JHNC0E/chris-hemsworth-poster-thor-the-dark-world-2013-2JHNC0E.jpg",
    link: "https://www.instagram.com/julian.stiber/p/By5RBApiDzE/?img_index=1",
  },
  {
    src: "https://c7.alamy.com/comp/E7R5YD/captain-america-the-winter-soldier-year-2014-usa-director-anthony-E7R5YD.jpg",
    link: "https://www.instagram.com/p/CeT3COysRNN/?img_index=2",
  },
  {
    src: "https://c7.alamy.com/comp/MHGFY6/guardians-of-the-galaxy-2014-directed-by-james-gunn-and-starring-chris-pratt-vin-diesel-bradley-cooper-zoe-saldana-and-dave-bautista-a-motley-crew-of-criminals-save-the-universe-in-style-MHGFY6.jpg",
    link: "https://www.instagram.com/godfreydadich/",
  },
  {
    src: "https://c7.alamy.com/comp/MHGFY2/avengers-age-of-ultron-2015-directed-by-joss-whedon-and-starring-robert-downey-jr-chris-evans-mark-ruffalo-chris-hemsworth-and-scarlett-johansson-a-sentient-global-defence-program-called-ultron-decides-humans-pose-the-greatest-to-earth-MHGFY2.jpg",
    link: "https://www.instagram.com/p/Bty1U6BhTOW/?img_index=5",
  },
  {
    src: "https://c7.alamy.com/comp/MJ2BN0/ant-man-2015-directed-by-peyton-reed-and-starring-paul-rudd-michael-douglas-and-corey-stoll-scott-lang-becomes-ant-man-with-the-help-of-dr-hank-pyms-amazing-suit-MJ2BN0.jpg",
    link: "https://www.instagram.com/p/C48dxn1LqhC/?igsh=dmV5ZWR0Z2Y3Zzlt&img_index=3",
  },
  {
    src: "https://c7.alamy.com/comp/MJ2BN5/captain-america-civil-war-2016-directed-by-anthony-russo-and-joe-russo-and-starring-chris-evans-robert-downey-jr-and-scarlett-johansson-things-get-political-but-captain-america-sticks-to-his-principles-splitting-the-avengers-MJ2BN5.jpg",
    link: "https://www.instagram.com/p/C08ZDVyyRhK/?img_index=2&igsh=bHAyZjcxYW1jZDNu",
  },
  
  
]
