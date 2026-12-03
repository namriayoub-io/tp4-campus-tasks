import { useState } from 'react';
import { StyleSheet, Text, View,TextInput, Pressable, FlatList } from 'react-native';

type Tache = {
  id: number;
  titre: string;
  faite: boolean;
};
type CarteTacheProps = {
  tache: Tache;
  onChanger: (id: number) => void;
  onSupprimer: (id: number) => void;
};
function CarteTache({ tache,onChanger,onSupprimer}: CarteTacheProps) {
  
  return (
   <View style={styles.view}>
     <Text style={styles.tachetitre}>{tache.titre}</Text>
      <View style={styles.view1}>
       <Text style={styles.tachefaite}>{tache.faite ? 'Terminée' : 'À faire'}</Text>

       <Pressable onPress={() => onChanger(tache.id)} ><Text style={styles.tachefaite}>Changer</Text></Pressable>
        <Pressable onPress={() => onSupprimer(tache.id)} ><Text style={styles.tachefaite}>supprimer</Text></Pressable>
      </View>  
   </View>
 );

}


export default function App() {
  //etape 1 :
  const [saisie, setSaisie] = useState('');

  const [message, setMessage] = useState('');

  const [taches, setTaches] = useState<Tache[]>([
    { id: 1, titre: 'Lire le cours', faite: false },
    { id: 2, titre: 'Installer Expo', faite: true },
  ]);
  //etape 2 : 
  function ajouter() {
    const titre = saisie.trim();
    if(titre.length === 0){
      setMessage('Saisissez une tâche avant de valider.');
      return;
    }
    setTaches((avant) => {
      const id = avant.reduce((max,t)=>Math.max(max,t.id),0)+1;
      return [...avant, { id, titre, faite: false }];
    })
    setSaisie('');
    setMessage('Tâche ajoutée.');
  }
  
  function changer(id :number){
    setTaches((avant) => avant.map((t)=> t.id === id ? { ...t, faite : !t.faite} : t));
    setMessage('Statut mis a jour');
  }

  function supprimer(id: number) {
   setTaches((avant) => avant.filter((t) => t.id !== id));
   setMessage('Tâche supprimée.');
  }
 const restantes = taches.filter((t) => !t.faite).length;


  return (

    <FlatList data={taches} keyExtractor={(item) => String(item.id)} contentContainerStyle={styles.page}
        ListHeaderComponent={
          <View>
            <Text style={styles.titre}>CampusTasks+</Text>

            <Text style={styles.soustitre}>Mes Taches Universitaire</Text>

            <TextInput value={saisie} onChangeText={setSaisie} placeholder="Exemple : Réviser JSX" style={styles.saisir}/>

            <Pressable onPress={ajouter} ><Text style={styles.ajouter}>Ajouter tâche</Text></Pressable>

            <Text style={styles.taches}>Tâches restantes : {restantes} / {taches.length}</Text>

          </View>
        }
        renderItem={({ item }) => (
          <CarteTache tache={item} onChanger={changer} onSupprimer={supprimer}/>)}
        
          ListEmptyComponent={<Text style={styles.erreur}>Aucune tâche pour le moment.</Text>}
    />
   

      
  );
}

const styles = StyleSheet.create({
  page : {flex:1,backgroundColor : '#f1f1f1'},
  titre : {color : 'white' ,fontSize : 20,textAlign : 'center',margin : 50,marginBottom : 20,fontWeight : 'bold',backgroundColor : 'rgb(33, 38, 124)',padding : 15,borderRadius : 15},
  soustitre : {textAlign : 'center',color : 'grey',marginBottom : 20,fontWeight :'bold'},
  saisir : {textAlign : 'center' , backgroundColor : '#d0d0d0',marginLeft : 50,marginRight : 50,padding : 12,borderRadius : 10},
  ajouter : {textAlign : 'center',fontSize : 15,fontWeight : 'bold',backgroundColor : 'rgb(38, 44, 163)', color : 'white',padding : 12, marginTop : 20,marginLeft : 50,marginRight : 50,borderRadius : 10},
  taches : {textAlign : 'center',marginTop : 15,fontSize : 20,fontWeight : 'bold',color : '#1c1f5fd0'},
  view : {marginTop : 15, backgroundColor : '#c9c9c949',marginLeft : 30,marginRight : 30,borderRadius : 15,marginBottom :20},
  tachetitre : {textAlign : 'center',marginBottom :10,fontSize : 17,fontWeight :'bold',color : '#1c1f5fd0',marginTop:10},
  view1 : {flexDirection : 'row' ,marginBottom : 10,marginLeft : 10},
  tachefaite : {marginRight : 70,marginTop:20,fontSize : 13,fontWeight :'bold',color :'rgba(38, 103, 163, 0.71)' },
  erreur:{textAlign : 'center',marginTop : 20,fontSize :17,fontWeight : 'bold',color : '#c10202a8'}



});
