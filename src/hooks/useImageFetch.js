import React, { useState } from 'react'
import { ENV } from '../config/env'
import {PixabayService} from "../services/pixabay.service"
export const useImageFetch = () => {
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(false)
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState(null)
    const [hasMore, setHasMore] = useState(true)


    // Making function to fetch

    const fetchImage = async (searchQuery, pageNum = 1, append = (false)) => {
        if (append) {
            setLoadingMore(true);
            await new Promise((resolve) =>
  setTimeout(resolve, ENV.LOAD_MORE_DELAY)
);
        }
        else {
            setLoading(true)
        }
        setError(null)
        try {
            const perpage = append ? ENV.PER_PAGE_LOAD_MORE : ENV.PER_PAGE_INITIAL
            const data = await PixabayService.fetchImages(searchQuery, pageNum, perpage)
            if (data.hits && data.hits.length > 0) {
                if (append) {
                    setImages((prev) => [...prev, ...data.hits])
                }
                else {
                    setImages(data.hits)

                }

                setHasMore(data.hits.length === perpage)
            }
            else {
                setError("NO images found....")
            }
        } catch (error) {
            setError(error.message)
            setHasMore(false)
        }
        finally {
            setLoading(false)
            setLoadingMore(false)
        }
    }

    const resetImages = () => {
        setImages([])
        setHasMore(true)
    }
    return { images, loading, loadingMore, error, hasMore, fetchImage, resetImages }
}
