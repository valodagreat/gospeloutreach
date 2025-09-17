import MiniCard from "../Cards/MiniCard"
import Image from "next/image"
import bgImage from "../../assets/final_transparent_image.png"
import cross from "../../assets/proclaim_icon.png"


const HomePage = () => {
  const posts = [
    {
      title: "Knowing God",
      description: "A treatise on the pursuit of God",
      image: "https://cdn.pixabay.com/photo/2016/11/29/07/22/bible-1868070_640.jpg",
      author: "James Olayinka",
    },
  ]
  return (
    <div className=" p-5 md:px-10 w-full">
      <div>
        <h1 className="font-bold text-[24px] leading-[28.8px] md:text-[32px] md:leadimg-[38.4px] text-[#000A0F] py-5">
          Who we are
        </h1>
        <p className="font-normal md:text-[1.2rem] text-[1rem] text-[#000A0F]">
          Welcome to Gospel Outreach blog dedicated to spreading the good news of Jesus Christ, inspiring faith, and
          sharing God’s love with the world.
        </p>
        <p className="font-normal md:text-[1.2rem] text-[1rem] text-[#000A0F] py-3">
          At the heart of our mission is the desire to equip believers, encourage seekers, and bring the transformative
          power of the Gospel to every heart. We believe that through scripture, prayer, reason, and meaningful
          conversations, lives can be transformed, and communities can flourish in the grace of God.
        </p>
      </div>
      <div className="py-5">
        <h1 className="font-bold text-[24px] leading-[28.8px] md:text-[32px] md:leadimg-[38.4px] text-[#000A0F] py-5">
          Our Purpose
        </h1>
        <div className="flex md:flex-row flex-col items-center gap-y-5 gap-x-10">
          <div className="tablet:w-1/2 md:py-10">
            <Image src={bgImage} priority width={1024} height={1024} alt="background image" className="w-[]" />
          </div>
          <div>
            <div className="font-normal md:text-[1.1rem] text-[0.9rem] text-[#000A0F] flex flex-col gap-y-5">
              <div>
                <div className="flex gap-x-2 pb-3 items-center">
                  <Image src={cross} priority width={24} height={24} alt="background image" className="w-[]" />
                  <p className="font-bold">Proclaim the Gospel</p>
                </div>
                <p>
                  Sharing the message of salvation through Jesus Christ to reach those who have not yet experienced His
                  love.
                </p>
              </div>
              <div>
                <div className="flex gap-x-2 pb-3 items-center">
                  <Image src={cross} priority width={24} height={24} alt="background image" className="w-[]" />
                  <p className="font-bold">Equip Believers</p>
                </div>
                <p>
                  Providing biblical teachings, apologetics resources, and inspiration to strengthen the faith of
                  Christians in their daily walk with God
                </p>
              </div>
              <div>
                <div className="flex gap-x-2 pb-3 items-center">
                  <Image src={cross} priority width={24} height={24} alt="background image" className="w-[]" />
                  <p className="font-bold">Encourage Hearts</p>
                </div>
                <p>
                  Offering hope, comfort, and guidance through stories, devotionals, and reflections rooted in the Word
                  of God
                </p>
              </div>
              <div>
                <div className="flex gap-x-2 pb-3 items-center">
                  <Image src={cross} priority width={24} height={24} alt="background image" className="w-[]" />
                  <p className="font-bold">Defend the Faith</p>
                </div>
                <p>
                  Answering tough questions about Christianity and engaging in respectful dialogue with skeptics and
                  seekers.
                </p>
              </div>
              <div id="Offer" className=""></div>
            </div>
            {/* <div className='font-normal md:text-[1.1rem] text-[0.9rem] md:leading-[150%] leading-[100%] text-[#000A0F]' >
              <ul className=' list-disc pl-5 py-3' >
                <li><span className='font-bold' >Proclaim the Gospel:</span> Sharing the message of salvation through Jesus Christ to reach those who have not yet experienced His love.</li>
                <li><span className='font-bold' >Equip Believers:</span> Providing biblical teachings, apologetics resources, and inspiration to strengthen the faith of Christians in their daily walk with God</li>
                <li><span className='font-bold' >Encourage Hearts:</span> Offering hope, comfort, and guidance through stories, devotionals, and reflections rooted in the Word of God</li>
                <li><span className='font-bold' >Defend the Faith:</span> Answering tough questions about Christianity and engaging in respectful dialogue with skeptics and seekers.</li>
              </ul>
            </div> */}
          </div>
        </div>
      </div>
      <div className="pb-5">
        <h1 className="font-bold text-[24px] leading-[28.8px] md:text-[32px] md:leadimg-[38.4px] text-[#000A0F] py-5">
          What We Offer
        </h1>
        <p className="font-bold md:text-[1.4rem] text-[1.2rem] md:leading-[150%] leading-[100%] text-[#000A0F] pb-5">
          Through our blog, we share:
        </p>
        {/* <div className='font-normal md:text-[1.1rem] text-[0.9rem] md:leading-[150%] leading-[100%] text-[#000A0F]' >
          <ul className=' list-disc pl-5 py-3' >
            <li><span className='font-bold' >Biblical Teachings:</span> In-depth articles and studies to help you understand and apply God’s Word in your life.</li>
            <li><span className='font-bold' >Apologetics Resources:</span> Clear and thoughtful responses to questions about Christian doctrines, faith, science, morality, and the scripture.</li>
            <li><span className='font-bold' >Inspiring Stories:</span> Real-life testimonies of faith, redemption, and the power of God’s love.</li>
            <li><span className='font-bold' >Practical Guidance:</span> Encouragement and advice for navigating life’s challenges as a follower of Christ.</li>
            <li><span className='font-bold' >Evangelistic Tools:</span> Resources and tips for sharing the Gospel and defending it with confidence and grace.</li>
          </ul>
        </div> */}
        <div>
          <div className="flex md:gap-x-[50px] xl:gap-x-[60px] md:gap-y-[60px] gap-y-[36px] flex-wrap gap-x-5">
            <div className="md:w-[350px] md:max-h-[600px] w-[200px] bg-[#F1F3F4] px-4 rounded-xl pt-4 md:pt-0">
              <h1 className="font-bold md:text-[20px] text-[16px] md:leading-[64px] leading-[24px] text-[#000A0F]">
                Biblical Teachings
              </h1>
              <p className="pb-4 text-[12px] md:text-[16px]">
                In-depth articles and studies to help you understand and apply God’s Word in your life.
              </p>
            </div>
            <div className="md:w-[350px] md:max-h-[600px] w-[200px] bg-[#F1F3F4] px-4 rounded-xl pt-4 md:pt-0">
              <h1 className="font-bold md:text-[20px] text-[16px] md:leading-[64px] leading-[24px] text-[#000A0F]">
                Inspiring Stories
              </h1>
              <p className="pb-4 text-[12px] md:text-[16px]">
                Real-life testimonies of faith, redemption, and the power of God’s love.
              </p>
            </div>
            <div className="md:w-[350px] md:max-h-[600px] w-[200px] bg-[#F1F3F4] px-4 rounded-xl pt-4 md:pt-0">
              <h1 className="font-bold md:text-[20px] text-[16px] md:leading-[64px] leading-[24px] text-[#000A0F]">
                Apologetics Resources
              </h1>
              <p className="pb-4 text-[12px] md:text-[16px]">
                Clear and thoughtful responses to questions about Christian doctrines, faith, science, morality, and the
                scripture.
              </p>
            </div>
            <div className="md:w-[350px] md:max-h-[600px] w-[200px] bg-[#F1F3F4] px-4 rounded-xl pt-4 md:pt-0">
              <h1 className="font-bold md:text-[20px] text-[16px] md:leading-[64px] leading-[24px] text-[#000A0F]">
                Practical Guidance
              </h1>
              <p className="pb-4 text-[12px] md:text-[16px]">
                Encouragement and advice for navigating life’s challenges as a follower of Christ.
              </p>
            </div>
            <div className="md:w-[350px] md:max-h-[600px] w-[200px] bg-[#F1F3F4] px-4 rounded-xl pt-4 md:pt-0">
              <h1 className="font-bold md:text-[20px] text-[16px] md:leading-[64px] leading-[24px] text-[#000A0F]">
                Evangelistic Tools
              </h1>
              <p className="pb-4 text-[12px] md:text-[16px]">
                Resources and tips for sharing the Gospel and defending it with confidence and grace.
              </p>
            </div>
            <div id="OurVision" className=""></div>
          </div>
        </div>
      </div>
      <div className="pb-5">
        <h1 className="font-bold text-[24px] leading-[28.8px] md:text-[32px] md:leadimg-[38.4px] text-[#000A0F] py-5">
          Our Vision
        </h1>
        <p className="font-normal md:text-[1.1rem] text-[1rem] text-[#000A0F] py-3">
          To see individuals and communities around the world transformed by the Gospel of Christ, walking in the light
          of God’s truth, and living as witnesses to His grace.
        </p>
        <p className="font-normal md:text-[1.1rem] text-[1rem] text-[#000A0F] ">
          We are inspired by scriptures like <b>1 Peter 3:15:</b>
        </p>
        <p className="text-center md:text-left md:pl-5 text-[#000A0F] py-3">
          <em>
            <q>
              But sanctify the Lord God in your hearts, and always be ready to give a defense to everyone who asks you a
              reason for the hope that is in you, with meekness and fear.
            </q>
          </em>
        </p>
        <p className="font-normal md:text-[1.1rem] text-[1rem] text-[#000A0F]">
          At <b>Gospel Outreach</b>, we embrace the call to provide clear, compassionate, and thoughtful answers to
          those seeking the truth. Our goal is to help believers grow in confidence to defend their faith, while
          presenting the Gospel in a way that resonates with both hearts and minds.
        </p>
      </div>
      <div className="pb-5">
        <h1 className="font-bold text-[24px] leading-[28.8px] md:text-[32px] md:leadimg-[38.4px] text-[#000A0F] py-5">
          Join Us in the Mission
        </h1>
        <p className="font-normal md:text-[1.1rem] text-[1rem] text-[#000A0F] py-3">
          We invite you to be a part of this journey ! Whether you’re here to deepen your understanding of God’s Word,
          strengthen your ability to share and defend your faith, or find encouragement, is here to support you every
          step of the way.
        </p>
        <p className="font-normal md:text-[1.1rem] text-[1rem] text-[#000A0F] ">
          <b>Together</b>, let’s shine the light of Christ in a world in need of truth and hope.
        </p>
        <p className="text-center md:text-left md:pl-5 text-[#000A0F] py-3">
          <em>
            <q>Go therefore and make disciples of all nations...</q>
          </em>{" "}
          – Matthew 28:19
        </p>
      </div>
      <div>
        <h1 className="font-bold text-[24px] leading-[28.8px] md:text-[32px] md:leadimg-[38.4px] text-[#000A0F] pt-5">
          Articles
        </h1>
        {posts?.length > 0 ? (
          <div className="md:py-10 py-5 w-full">
            <div className="flex w-full flex-col md:flex-row md:flex-wrap ">
              {posts?.map((previews, index) => (
                <div key={previews?._id} className={`${""} w-full max-w-[400px] py-3 md:py-5 md:px-2.5`}>
                  <MiniCard data={previews} league cardHeight={320} imageHeight={208} textHeight={112} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex justify-center items-center h-[60vh] w-full text-[20px] font-medium">
            No Articles yet
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
