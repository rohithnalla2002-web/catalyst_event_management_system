import React, { createContext, useContext, useState, useEffect } from 'react'

const DashboardContext = createContext(undefined)

export const DashboardProvider = ({ children }) => {
  const [services, setServices] = useState([])
  const [bookings, setBookings] = useState([])
  const [payments, setPayments] = useState([])
  const [payoutMethods, setPayoutMethods] = useState([])

  // Load data from localStorage
  useEffect(() => {
    const loadData = () => {
      const savedServices = localStorage.getItem('demoServicesV1')
      if (savedServices) setServices(JSON.parse(savedServices))

      const savedOrders = localStorage.getItem('demoServiceOrdersV1')
      if (savedOrders) {
        const allOrders = JSON.parse(savedOrders)
        const allBookings = []
        Object.values(allOrders).forEach((orders) => {
          allBookings.push(...orders)
        })
        setBookings(allBookings)
      }

      const savedPayments = localStorage.getItem('paymentsReceived')
      if (savedPayments) setPayments(JSON.parse(savedPayments))

      const savedPayoutMethods = localStorage.getItem('payoutMethods')
      if (savedPayoutMethods) setPayoutMethods(JSON.parse(savedPayoutMethods))
    }

    loadData()
  }, [])

  const addService = (service) => {
    const updated = [...services, service]
    setServices(updated)
    localStorage.setItem('demoServicesV1', JSON.stringify(updated))
  }

  const updateService = (id, service) => {
    const updated = services.map((s) => (s.id === id ? service : s))
    setServices(updated)
    localStorage.setItem('demoServicesV1', JSON.stringify(updated))
  }

  const deleteService = (id) => {
    const updated = services.filter((s) => s.id !== id)
    setServices(updated)
    localStorage.setItem('demoServicesV1', JSON.stringify(updated))
  }

  const addBooking = (booking) => {
    const updated = [...bookings, booking]
    setBookings(updated)

    const savedOrders = localStorage.getItem('demoServiceOrdersV1')
    const allOrders = savedOrders ? JSON.parse(savedOrders) : {}
    if (!allOrders[booking.serviceId]) {
      allOrders[booking.serviceId] = []
    }
    allOrders[booking.serviceId].push(booking)
    localStorage.setItem('demoServiceOrdersV1', JSON.stringify(allOrders))
  }

  const updateBooking = (id, updates) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, ...updates } : b
    )
    setBookings(updated)

    const savedOrders = localStorage.getItem('demoServiceOrdersV1')
    const allOrders = savedOrders ? JSON.parse(savedOrders) : {}
    Object.keys(allOrders).forEach((serviceId) => {
      const orders = allOrders[serviceId].map((o) =>
        o.id === id ? { ...o, ...updates } : o
      )
      allOrders[serviceId] = orders
    })
    localStorage.setItem('demoServiceOrdersV1', JSON.stringify(allOrders))
  }

  const addPayment = (payment) => {
    const updated = [payment, ...payments]
    setPayments(updated)
    localStorage.setItem('paymentsReceived', JSON.stringify(updated))
  }

  const addPayoutMethod = (method) => {
    const updated = [...payoutMethods, method]
    setPayoutMethods(updated)
    localStorage.setItem('payoutMethods', JSON.stringify(updated))
  }

  const removePayoutMethod = (index) => {
    const updated = payoutMethods.filter((_, i) => i !== index)
    setPayoutMethods(updated)
    localStorage.setItem('payoutMethods', JSON.stringify(updated))
  }

  return (
    <DashboardContext.Provider
      value={{
        services,
        bookings,
        payments,
        payoutMethods,
        addService,
        updateService,
        deleteService,
        addBooking,
        updateBooking,
        addPayment,
        addPayoutMethod,
        removePayoutMethod,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export const useDashboard = () => {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}

