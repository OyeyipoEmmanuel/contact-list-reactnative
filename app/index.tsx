import { FlatList, Image, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { CONTACTS, ContactsType } from "@/datas/contacts";


const ContactList = ({contact}: {contact: ContactsType})=>{
  return (
    <View  className="flex flex-row gap-3 py-3">
      <Image source={{uri: contact.avatar}} className="rounded-md w-8 h-8"/>

      <View className="flex flex-col justify-between">
        <Text>{contact.name}</Text>
        <Text>{contact.phone}</Text>
      </View>
    </View>
  )
}
export default function Index() {

  return (
    <SafeAreaView className=" flex-1 bg-[#F8F9FA]">
      <View className="flex-1 flex-col p-4 gap-8">
        {/* Search Input */}
        <View className="border border-[#DCDCE1] px-4 py-3 rounded-lg bg-white grid grid-cols-[10%_90%]">
          <EvilIcons name="search" size={24} color="black" />
          <TextInput className="text-black outline-none text-lg" placeholder="Search" />
        </View>

        <FlatList
          data={CONTACTS}
          renderItem={({item}) => <ContactList contact={item}/>}
          keyExtractor={item => item.id}
        />

      </View>
    </SafeAreaView>
  );
}
