import React from 'react'
import Image from 'next/image'
import styles from "./footer.module.css"

const footer = () => {
  return (
    <div className={styles.container}>
        <div>@2026 Nikhil.All rights reserved.</div>
        <div className={styles.social}>
            <Image src="/1.png" width={15} height={15} alt="Social Icon 1" className={styles.icon} />
            <Image src="/2.png" width={15} height={15} alt="Social Icon 2" className={styles.icon} />
            <Image src="/3.png" width={15} height={15} alt="Social Icon 3" className={styles.icon} />
            <Image src="/4.png" width={15} height={15} alt="Social Icon 4" className={styles.icon} />
        </div>
    </div>
  )
}

export default footer