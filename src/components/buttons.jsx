"use client";

export default function ProfileButton({ mensaje }) {
  return <button onClick= {() => console.log("Ir a perfil")}>{mensaje}</button>;
}