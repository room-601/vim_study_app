import style from './styles.module.scss'
import { useModeContext } from '@/context/useModeContext'
import { QuizInput } from '@/components/partial/Quiz/QuizInput'
import { add } from '@room-601/npm-package-example'

export const Top: React.FC = () => {
  const { mode, setMode } = useModeContext()

  const handleClickStart = () => {
    setMode('question')
  }

  const handleClickAdd = () => {
    const result = add(1, 2)
    window.alert(`結果：${result}`)
  }

  return (
    <div>
      <div className={style.topWrapper}>
        {mode === 'top' ? (
          <div className={style.start}>
            <p>vimを学習しよう！</p>
            <button onClick={handleClickStart} className={style.button}>
              始める
            </button>
            <button onClick={handleClickAdd} className={style.button}>
              足し算してみる
            </button>
          </div>
        ) : (
          <QuizInput />
        )}
      </div>
    </div>
  )
}
