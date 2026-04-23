import { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView
} from 'react-native'
import { supabase } from '../lib/supabase'

const CATEGORIES = [
  'Phone/Laptop Repair', 'Food & Drinks', 'Bouquet & Flowers',
  'Clothing & Tailoring', 'Beauty & Wellness', 'Printing', 'Others'
]

export default function RegisterBusiness() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [contact, setContact] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    if (!name || !category || !contact) {
      Alert.alert('Missing info', 'Please fill in business name, category, and contact number.')
      return
    }
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('businesses').insert({
      owner_id: user.id,
      name,
      description,
      category,
      contact_number: contact,
      address,
    })
    setLoading(false)
    if (error) Alert.alert('Error', error.message)
    else Alert.alert('Business registered!', `${name} is now listed on LocalHustle. 🎉`)
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Register Your Business</Text>
      <Text style={styles.label}>Business Name *</Text>
      <TextInput style={styles.input} placeholder="e.g. Juan's Phone Repair" value={name} onChangeText={setName} />

      <Text style={styles.label}>Category *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, category === cat && styles.chipSelected]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.chipText, category === cat && styles.chipTextSelected]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Tell customers what you offer..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Contact Number *</Text>
      <TextInput style={styles.input} placeholder="09XX XXX XXXX" value={contact} onChangeText={setContact} keyboardType="phone-pad" />

      <Text style={styles.label}>Address / Location</Text>
      <TextInput style={styles.input} placeholder="e.g. Brgy. San Nicolas, Cebu City" value={address} onChangeText={setAddress} />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? 'Registering...' : 'Register Business'}</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24, paddingBottom: 48 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6, marginTop: 16 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 14, fontSize: 15 },
  textarea: { height: 90, textAlignVertical: 'top' },
  categories: { flexDirection: 'row', marginBottom: 4 },
  chip: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 8, marginRight: 8
  },
  chipSelected: { backgroundColor: '#6C47FF', borderColor: '#6C47FF' },
  chipText: { fontSize: 13, color: '#555' },
  chipTextSelected: { color: '#fff', fontWeight: '600' },
  button: {
    backgroundColor: '#6C47FF', borderRadius: 10,
    padding: 16, alignItems: 'center', marginTop: 32
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
})