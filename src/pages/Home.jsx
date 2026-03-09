import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query, limit } from 'firebase/firestore'
import { db } from '../data/connect'
import Banner from '../components/home/Banner'
import ContactHome from '../components/home/Home_Contact'
import Home_land from '../components/home/Home_land'
import RegionFilter from '../components/RegionFilter'
import CharacterFilterBar from '../components/CharacterFilterBar'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [vungDat, setVungDat] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postQuery = query(
          collection(db, 'baiviet'),
          orderBy('ngayCapNhat', 'desc'),
          limit(5)
        )

        const vungDatQuery = collection(db, 'Vungdat')

        const [postSnap, vungDatSnap] = await Promise.all([
          getDocs(postQuery),
          getDocs(vungDatQuery),
        ])

        setPosts(postSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        setVungDat(vungDatSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
      } catch (err) {
        console.error(err)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <Banner />
      <ContactHome posts={posts} />
      <Home_land vungDat={vungDat} />
      <CharacterFilterBar/>
    </>
  )
}

export default Home
