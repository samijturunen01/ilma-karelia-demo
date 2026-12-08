import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { ArrowMark, Eyebrow } from '../components/ui'
import { forms } from '../forms'

const allForms = Object.values(forms)

export default function Privacy() {
  const notice = usePrivacyNotice(allForms)
  return (
    <section className="pt-10 pb-20 sm:pt-14">
      <div className="wrap">
        <div className="has-shaft relative pl-6 sm:pl-9">
          <span aria-hidden="true" className="absolute top-1 bottom-0 left-0 w-[6px] bg-blue sm:w-2" />
          <ArrowMark className="absolute -top-5 -left-[9px] w-6 text-blue sm:-left-2 sm:w-[30px]" />
          <Eyebrow>Ilma-Karelia Oy</Eyebrow>
          <h1 className="display mt-4 text-[clamp(1.9rem,1.2rem+3.4vw,4rem)] text-navy">{notice.title}</h1>
        </div>
        <div aria-hidden="true" className="duct mt-6" />
        <div className="mt-10 max-w-3xl bg-white p-6 sm:p-10">
          <PrivacyNotice
            forms={allForms}
            className="space-y-4 text-lg leading-relaxed"
            headingClassName="heading mt-10 text-2xl text-navy first:mt-0"
            listClassName="list-disc space-y-1 pl-6"
            linkClassName="link"
          />
        </div>
      </div>
    </section>
  )
}
