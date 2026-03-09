import { useEffect, useState } from 'react'
import {
  collection,
  getDocs,
  orderBy,
  query
} from 'firebase/firestore'

import New_Content_Card from '../components/news/News_Content_Card'
import New_Content_List from '../components/news/News_Content_List'

const News = ({dulieu}) => {
  const [dulieu1, setDulieu] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const q = query(
        collection(dulieu, 'baiviet'),
        orderBy('ngayCapNhat', 'desc')
      )
      const snapshot = await getDocs(q)
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setDulieu(data)
    }
    fetchData()
  }, [])

  return (
    <div>
      <New_Content_Card dulieu={dulieu1} />
      <New_Content_List dulieu={dulieu1} />
    </div>
  )
}

export default News
