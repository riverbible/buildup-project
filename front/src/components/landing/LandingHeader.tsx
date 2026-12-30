import Button from "../common/button"
export default function LandingHeader() {
  return (
    <header className="landing-header">
      <div className="container landing-header__inner">
        <Button to="/signup" size="sm">
          무료로 시작하기
        </Button>
      </div>
    </header>
  )
}