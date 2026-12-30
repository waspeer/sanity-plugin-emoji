import {Picker as EmojiMartPicker} from 'emoji-mart'
import React, {useEffect, useRef} from 'react'

import type {EmojiMartProps} from '../types/emoji-mart-types'

/**
 * Mounts the emoji-mart picker element. Stands in for `@emoji-mart/react`, whose `react` peer
 * stops at 18.
 */
export const Picker: React.FC<EmojiMartProps> = (props) => {
  const ref = useRef<HTMLDivElement>(null)
  const pickerRef = useRef<EmojiMartPicker | null>(null)
  const propsRef = useRef(props)

  useEffect(() => {
    propsRef.current = props
    pickerRef.current?.update(props)
  })

  useEffect(() => {
    pickerRef.current = new EmojiMartPicker({...propsRef.current, ref})
    return () => {
      pickerRef.current = null
    }
  }, [])

  return <div ref={ref} />
}
