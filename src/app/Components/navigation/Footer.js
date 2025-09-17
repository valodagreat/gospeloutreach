import Link from "next/link"

const Footer = () => {
  return (
    <div className="bg-[#EAECED] p-5 md:p-10 md:min-h-[40vh]">
      <div className="flex md:flex-row flex-col md:justify-between md:items-start">
        <div>
          <Link className="font-black md:text-2xl text-[#000A0F]" href="/">
            Gospel Outreach
          </Link>
        </div>
        <div className="flex md:flex-row flex-col pt-6 md:pt-0">
          <div className="flex">
            <div className="md:pl-12">
              <h1 className="font-semibold text-[#000A0F] text-[1rem] md:leading-[24px] pb-1">Terms</h1>
              <p className="text-[#4E575C] py-1 text-[1rem] md:leading-[24px]">Privacy Policy</p>
              <p className="text-[#4E575C] py-1 text-[1rem] md:leading-[24px]">Terms of Use</p>
            </div>
          </div>
          <div>
            <div className="pt-6 md:pt-0 md:px-20">
              <h1 className="font-semibold text-[#000A0F] text-[1rem] md:leading-[24px] pb-1">Contact Us</h1>
              <a href="mailto:contact@gospeloutreach@gmail.com">
                <p className="text-[#4E575C] py-1 text-[1rem] md:leading-[24px] flex items-center">
                  <svg className="h-[24px] w-[24px] md:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  contact@gospeloutreach@gmail.com
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
