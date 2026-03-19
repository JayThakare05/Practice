import { useState, useEffect } from 'react'
import axios from 'axios'
import { Star, Trash2, Edit3, Plus, X, MessageSquare, User, Calendar } from 'lucide-react'

const API_URL = 'http://localhost:5000/api/reviews'

function App() {
  const [reviews, setReviews] = useState([])
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const res = await axios.get(API_URL)
      setReviews(res.data)
    } catch (err) {
      console.error('Error fetching reviews:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData)
      } else {
        await axios.post(API_URL, formData)
      }
      setFormData({ name: '', rating: 5, comment: '' })
      setEditingId(null)
      setShowForm(false)
      fetchReviews()
    } catch (err) {
      console.error('Error saving review:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (review) => {
    setFormData({ name: review.name, rating: review.rating, comment: review.comment })
    setEditingId(review.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return
    try {
      await axios.delete(`${API_URL}/${id}`)
      fetchReviews()
    } catch (err) {
      console.error('Error deleting review:', err)
    }
  }

  const StarRating = ({ rating, interactive = false, onRatingChange }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={18}
            className={`${s <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'} ${interactive ? 'cursor-pointer hover:scale-110' : ''} transition-transform`}
            onClick={() => interactive && onRatingChange(s)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
              Customer <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Reviews</span>
            </h1>
            <p className="text-slate-400 text-lg">Share your experience with us.</p>
          </div>
          <button
            onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', rating: 5, comment: '' }) }}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-2xl transition-all shadow-lg hover:shadow-blue-500/20 active:scale-95 group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            Write a Review
          </button>
        </header>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">{editingId ? 'Edit Review' : 'Add New Review'}</h2>
                <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3 text-slate-500" size={20} />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Rating</label>
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center justify-center">
                    <StarRating rating={formData.rating} interactive onRatingChange={(r) => setFormData({ ...formData, rating: r })} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Your Comment</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-3 text-slate-500" size={20} />
                    <textarea
                      required
                      placeholder="What did you think about our service?"
                      rows="4"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    ></textarea>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all active:scale-[0.98]"
                >
                  {loading ? 'Saving...' : (editingId ? 'Update Review' : 'Post Review')}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="group relative bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all hover:shadow-xl hover:shadow-blue-500/5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold border border-blue-600/30">
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-200">{review.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar size={12} />
                      {new Date(review.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(review)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors">
                    <Edit3 size={18} />
                  </button>
                  <button onClick={() => handleDelete(review.id)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="mb-4">
                <StarRating rating={review.rating} />
              </div>
              <p className="text-slate-400 leading-relaxed text-sm">
                "{review.comment}"
              </p>
            </div>
          ))}

          {reviews.length === 0 && (
            <div className="col-span-full py-20 bg-slate-900/50 border border-slate-800 border-dashed rounded-3xl flex flex-col items-center justify-center text-slate-500">
              <MessageSquare size={48} className="mb-4 opacity-20" />
              <p className="text-lg">No reviews yet. Be the first to leave one!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App

