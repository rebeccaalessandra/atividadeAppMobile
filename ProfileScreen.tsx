import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const ProfileScreen: React.FC = () => {
  const [name, setName] = useState('Rebecca Alessandra');
  const [description, setDescription] = useState('Desenvolvedora de Software em Inovação e Automação');
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(name);
  const [tempDescription, setTempDescription] = useState(description);

  const handleSave = () => {
    setName(tempName);
    setDescription(tempDescription);
    setIsEditing(false);
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.3v4ZU5fuLmurt7z9JVx3dwHaJQ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' }}
        style={styles.avatar}
      />

      {!isEditing ? (
        <>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.description}>{description}</Text>
          <TouchableOpacity style={styles.button} onPress={() => setIsEditing(true)}>
            <Text style={styles.buttonText}>Editar Perfil</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            value={tempName}
            onChangeText={setTempName}
            placeholder="Nome"
          />
          <TextInput
            style={[styles.input, styles.textArea]}
            value={tempDescription}
            onChangeText={setTempDescription}
            placeholder="Descrição"
            multiline
          />
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Salvar</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
 
 container: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
//backgroundColor: '#c98cb4ff', // rosa claro estilo "misty rose"
},

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    padding: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#f1ececff',
    marginBottom: 10,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});