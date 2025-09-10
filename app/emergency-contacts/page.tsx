"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Plus, Phone, User, Trash2 } from "lucide-react"

export default function EmergencyContactsPage() {
  const router = useRouter()
  const [contacts, setContacts] = useState([
    { id: 1, name: "John Doe", relation: "Brother", phone: "+91 9876543211" },
    { id: 2, name: "Jane Smith", relation: "Friend", phone: "+91 9876543212" },
  ])
  const [isAdding, setIsAdding] = useState(false)
  const [newContact, setNewContact] = useState({ name: "", relation: "", phone: "" })

  const addContact = () => {
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, { ...newContact, id: Date.now() }])
      setNewContact({ name: "", relation: "", phone: "" })
      setIsAdding(false)
    }
  }

  const deleteContact = (id: number) => {
    setContacts(contacts.filter((contact) => contact.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <div className="flex items-center gap-4 p-4 pt-6 bg-white shadow-sm">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-semibold text-gray-800">Emergency Contacts</h1>
      </div>

      <div className="p-4 pb-20 space-y-4">
        {/* Add Contact Button */}
        <Button
          onClick={() => setIsAdding(true)}
          className="w-full h-12 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-2xl transition-all duration-300"
          style={{
            boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)",
          }}
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Emergency Contact
        </Button>

        {/* Add Contact Form */}
        {isAdding && (
          <Card className="p-6 rounded-3xl border-0 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Contact</h3>
            <div className="space-y-4">
              <Input
                placeholder="Name"
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="h-12 rounded-2xl"
              />
              <Input
                placeholder="Relation (e.g., Brother, Friend)"
                value={newContact.relation}
                onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                className="h-12 rounded-2xl"
              />
              <Input
                placeholder="Phone Number"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                className="h-12 rounded-2xl"
              />
              <div className="flex gap-2">
                <Button onClick={addContact} className="flex-1 bg-green-500 hover:bg-green-600">
                  Save Contact
                </Button>
                <Button variant="outline" onClick={() => setIsAdding(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Contacts List */}
        <div className="space-y-3">
          {contacts.map((contact) => (
            <Card key={contact.id} className="p-4 rounded-2xl border-0 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <User className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{contact.name}</p>
                    <p className="text-sm text-gray-600">{contact.relation}</p>
                    <p className="text-sm font-medium text-red-600">{contact.phone}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="text-green-600">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-600"
                    onClick={() => deleteContact(contact.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {contacts.length === 0 && (
          <Card className="p-8 text-center rounded-3xl border-0 shadow-lg">
            <Phone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Emergency Contacts</h3>
            <p className="text-gray-500">Add contacts for quick access during emergencies</p>
          </Card>
        )}
      </div>
    </div>
  )
}
