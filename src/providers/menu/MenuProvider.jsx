import React, { createContext, useReducer, useContext } from 'react'

const MenuContext = createContext(null)

const initialState = {
  isOpenMenu: false,
  isOpenControls: false,
}

const menuReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_MENU':
      return {
        ...state,
        isOpenMenu: !state.isOpenMenu,
      }
    case 'TOGGLE_CONTROLS':
      return {
        ...state,
        isOpenControls: !state.isOpenControls,
      }
    case 'CLOSE_MENU':
      return {
        ...state,
        isOpenMenu: false,
      }
    case 'CLOSE_CONTROLS':
      return {
        ...state,
        isOpenControls: false,
      }
    default:
      return state
  }
}

export const MenuProvider = ({ children }) => {
  const [state, dispatch] = useReducer(menuReducer, initialState)

  const toggleMenu = () => {
    dispatch({ type: 'TOGGLE_MENU' })
  }

  const toggleControls = () => {
    dispatch({ type: 'TOGGLE_CONTROLS' })
  }

  const closeMenu = () => {
    dispatch({ type: 'CLOSE_MENU' })
  }

  const closeControls = () => {
    dispatch({ type: 'CLOSE_CONTROLS' })
  }

  const values = {
    isOpenMenu: state.isOpenMenu,
    isOpenControls: state.isOpenControls,
  }

  const functions = {
    toggleMenu,
    toggleControls,
    closeMenu,
    closeControls,
  }

  return (
    <MenuContext.Provider value={{ state, dispatch, ...values, ...functions }}>
      {children}
    </MenuContext.Provider>
  )
}

export const useMenu = () => {
  const context = useContext(MenuContext)

  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider')
  }

  return context
}
