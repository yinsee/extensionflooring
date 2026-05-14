import TopNav from './TopNav'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col">
      <TopNav />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  )
}
