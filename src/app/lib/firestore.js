import { db } from "./firebase"
import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore"

// Collection reference
const articlesCollection = collection(db, "Article")

// Create article
export const createArticle = async (articleData) => {
  try {
    const docRef = await addDoc(articlesCollection, {
      ...articleData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error("Error creating article:", error)
    return { success: false, error: error.message }
  }
}

// Get all articles
export const getArticles = async (limitCount = 10) => {
  try {
    const q = query(articlesCollection, orderBy("createdAt", "desc"), limit(limitCount))
    const querySnapshot = await getDocs(q)
    const articles = []
    querySnapshot.forEach((doc) => {
      articles.push({ id: doc.id, ...doc.data() })
    })
    return { success: true, articles }
  } catch (error) {
    console.error("Error getting articles:", error)
    return { success: false, error: error.message }
  }
}

// Get single article
export const getArticle = async (id) => {
  try {
    const docRef = doc(db, "Article", id)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      return { success: true, article: { id: docSnap.id, ...docSnap.data() } }
    } else {
      return { success: false, error: "Article not found" }
    }
  } catch (error) {
    console.error("Error getting article:", error)
    return { success: false, error: error.message }
  }
}

// Update article
export const updateArticle = async (id, articleData) => {
  try {
    const docRef = doc(db, "Article", id)
    await updateDoc(docRef, {
      ...articleData,
      updatedAt: serverTimestamp(),
    })
    return { success: true }
  } catch (error) {
    console.error("Error updating article:", error)
    return { success: false, error: error.message }
  }
}

// Delete article
export const deleteArticle = async (id) => {
  try {
    const docRef = doc(db, "Article", id)
    await deleteDoc(docRef)
    return { success: true }
  } catch (error) {
    console.error("Error deleting article:", error)
    return { success: false, error: error.message }
  }
}