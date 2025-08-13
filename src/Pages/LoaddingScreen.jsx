import { Spinner } from '@heroui/react'
import React from 'react'

export default function LoadingScreen() {
  return (
    <div className='h-[100vh] flex justify-center items-center'>
        <Spinner />
    </div>
  )
}
