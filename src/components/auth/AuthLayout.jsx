export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid grid-cols-[minmax(340px,0.85fr)_1.15fr] max-[800px]:grid-cols-1 bg-white">
      <section className="bg-[#294768] text-white py-[35px] px-[8%] flex flex-col justify-between min-h-screen max-[800px]:hidden">
        <div className="flex items-center gap-[11px] p-0">
          <div className="w-[44px] h-[44px] rounded-full border-2 border-black overflow-hidden shrink-0">
            <img
              src="https://scontent.cdninstagram.com/v/t51.2885-19/383774606_630188382333668_2660391563510280691_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=111&ig_cache_key=GI7v3xbkqqsqJz0CAPPxeRoInOskbkULAAAB1501500j-ccb7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy42MjUuQzMifQ%3D%3D&_nc_ohc=dR-uK5-T1YAQ7kNvwFBdBW6&_nc_oc=AdpxDOrqgoAlP7WQshYRfymtnil1ekK2JEMMAr3HafgJVE5ezgrEziSVvq3xTv7DUk0&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_ss=7bb8c&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQUCTnF76Dg_Z4rdhfzMSXNJVsJDyJrrUkAT9kd0MJyd1w&oe=6B341416"
              alt="Coding Club Logo"
              className="w-full h-full object-cover scale-110"
            />
          </div>

          <div>
            <strong className="block text-[15px] tracking-[-0.2px] text-white">
              Coding Club
            </strong>
            <span className="block text-[#c1cfdd] text-[10px] mt-[3px] tracking-[0.2px]">
              50-Day DSA Challenge
            </span>
          </div>
        </div>

        <div className="max-w-[430px] my-auto">
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#bdcddd]">
            BUILD THE HABIT
          </span>
          <h1 className="text-[43px] tracking-[-1.7px] leading-[1.12] mt-[15px] mb-[14px] font-bold">
            Small steps.
            <br />
            Stronger fundamentals.
          </h1>
          <p className="text-[13px] leading-[1.8] text-[#d2dce6] max-w-[380px] mt-0">
            A focused 50-day roadmap to help you build consistency with data
            structures and algorithms.
          </p>
          <div className="grid gap-[12px] mt-[30px]">
            <span className="text-[11px] text-[#e1e8ef] pl-[17px] relative before:content-[''] before:absolute before:left-0 before:top-[5px] before:w-[6px] before:h-[6px] before:bg-[#9bb3cb] before:rounded-full">
              50 carefully planned days
            </span>
            <span className="text-[11px] text-[#e1e8ef] pl-[17px] relative before:content-[''] before:absolute before:left-0 before:top-[5px] before:w-[6px] before:h-[6px] before:bg-[#9bb3cb] before:rounded-full">
              One compulsory problem a day
            </span>
            <span className="text-[11px] text-[#e1e8ef] pl-[17px] relative before:content-[''] before:absolute before:left-0 before:top-[5px] before:w-[6px] before:h-[6px] before:bg-[#9bb3cb] before:rounded-full">
              Optional practice when you want more
            </span>
          </div>
        </div>

        <div className="text-[9px] tracking-[1.4px] text-[#b7c7d7]">
          CODING CLUB · LEARN BY DOING
        </div>
      </section>

      <section className="grid place-items-center py-[40px] px-[28px] max-[800px]:min-h-screen max-[800px]:py-[35px] max-[800px]:px-[24px] max-[580px]:py-[28px] max-[580px]:px-[20px]">
        <div className="w-[min(390px,100%)]">
          <div className="hidden max-[800px]:flex items-center gap-[10px] mb-[34px]">
            <div className="w-[40px] h-[40px] rounded-full border-2 border-black overflow-hidden shrink-0">
              <img
                src="https://scontent.cdninstagram.com/v/t51.2885-19/383774606_630188382333668_2660391563510280691_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=111&ig_cache_key=GI7v3xbkqqsqJz0CAPPxeRoInOskbkULAAAB1501500j-ccb7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy42MjUuQzMifQ%3D%3D&_nc_ohc=dR-uK5-T1YAQ7kNvwFBdBW6&_nc_oc=AdpxDOrqgoAlP7WQshYRfymtnil1ekK2JEMMAr3HafgJVE5ezgrEziSVvq3xTv7DUk0&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_ss=7bb8c&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQUCTnF76Dg_Z4rdhfzMSXNJVsJDyJrrUkAT9kd0MJyd1w&oe=6B341416"
                alt="Coding Club Logo"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <strong className="text-[14px] text-[#2a3c52]">
              Coding Club
            </strong>
          </div>

          {children}
        </div>
      </section>
    </div>
  );
}

export default AuthLayout;
