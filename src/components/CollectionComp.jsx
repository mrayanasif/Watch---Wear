import React from 'react'

export default function CollectionComp() {
  return (
    
    <div>
        <section id="collection" className="products">
                <h2 className="section-title">New Arrivals</h2>
                <div className="grid">
                    <div className="card">
                        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80" alt="The Obsidian" />
                        <h3>The Obsidian</h3>
                        <p>$299.00</p>
                    </div>
                    <div className="card">
                        <img src="/watch1.jpg" alt="Silver Classic" />
                        <h3>Silver Classic</h3>
                        <p>$349.00</p>
                    </div>
                    <div className="card">
                        <img src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=500&q=80" alt="Alpine Leather" />
                        <h3>Alpine Leather</h3>
                        <p>$199.00</p>
                    </div>
                </div>
            </section>
        </div>
    
  )
}
