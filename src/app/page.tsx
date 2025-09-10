"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";
import { useIdleTimeout } from "../hooks/useIdleTimeout";
import { useDebounce } from "../hooks/useDebounce";
import { fetchPhotos, searchPhotos } from "../lib/api";
import { Photo } from "../types/api";
import ProtectedRoute from "../components/ProtectedRoute";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import ImageList from "../components/ImageList";
import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

export default function HomePage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  // Wait a bit before searching to avoid too many requests
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const itemsPerPage = 20;

  // Set up automatic logout after inactivity
  useIdleTimeout();

  useEffect(() => {
    if (!isAuthenticated) {
      return; // ProtectedRoute will handle the redirect
    }

    const loadPhotos = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedPhotos = await fetchPhotos();
        setPhotos(fetchedPhotos);
      } catch (err) {
        setError(
          err && typeof err === "object" && "message" in err
            ? String(err.message)
            : "Failed to load photos"
        );
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, [isAuthenticated]);

  // Show loading indicator while search is being debounced
  useEffect(() => {
    if (debouncedSearchQuery !== searchQuery) {
      setIsSearching(true);
    } else {
      setIsSearching(false);
    }
  }, [debouncedSearchQuery, searchQuery]);

  // Go back to page 1 when user searches for something new
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery]);

  // Filter photos based on what the user is searching for
  const filteredPhotos = useMemo(() => {
    return searchPhotos(photos, debouncedSearchQuery);
  }, [photos, debouncedSearchQuery]);

  // Calculate which photos to show on current page
  const totalPages = Math.ceil(filteredPhotos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPhotos = filteredPhotos.slice(startIndex, endIndex);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll back to top when changing pages
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />

        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Discover Amazing
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                {" "}
                Images
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Explore our curated collection of beautiful images. Use the search
              bar to find exactly what you&apos;re looking for.
            </p>

            <div className="max-w-lg mx-auto">
              <SearchBar
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search images by title..."
                isLoading={isSearching}
              />
            </div>
          </div>

          {/* Stats Section */}
          <div className="mb-8 animate-slide-up">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {loading ? "..." : photos.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Images</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-600">
                      {loading ? "..." : currentPhotos.length}
                    </div>
                    <div className="text-sm text-gray-600">Showing</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-600">
                      {searchQuery ? "Filtered" : "All"}
                    </div>
                    <div className="text-sm text-gray-600">Results</div>
                  </div>
                </div>
                <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="animate-fade-in">
            <ImageList
              photos={currentPhotos}
              loading={loading}
              error={error || undefined}
            />
          </div>

          {/* Pagination */}
          {!loading && !error && filteredPhotos.length > 0 && (
            <div className="mt-12">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalItems={filteredPhotos.length}
                itemsPerPage={itemsPerPage}
              />
            </div>
          )}
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
