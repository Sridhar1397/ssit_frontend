'use client'

import React, { useState } from 'react'

interface QuickViewModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  productId?: number;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ isOpen = false, onClose, productId }) => {
  const [showModal, setShowModal] = useState(isOpen)

  const handleClose = () => {
    setShowModal(false)
    onClose?.()
  }

  if (!showModal) return null

  return (
    <div id="yith-quick-view-modal" style={{ display: 'block' }}>
      <div className="yith-quick-view-overlay" onClick={handleClose}></div>
      <div className="yith-wcqv-wrapper">
        <div className="yith-wcqv-main">
          <div className="yith-wcqv-head">
            <button id="yith-quick-view-close" className="yith-wcqv-close" onClick={handleClose}>
              X
            </button>
          </div>
          <div id="yith-quick-view-content" className="woocommerce single-product">
            {/* Product content would go here */}
            <p>Quick view for product {productId}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuickViewModal