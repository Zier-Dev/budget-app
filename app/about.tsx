import { View, Text, TouchableOpacity } from 'react-native';
import { about } from '../style/about';

export default function About(){
    return(
    <View style={about.container}>
            <View style={about.bord}>
                <Text style={about.t}>About App</Text>
                 <Text style={about.para}>
  MyBudget is a simple and smart budgeting app designed to help you track your income, expenses, and savings in an easy and organized way.{"\n\n"}

  It automatically generates daily, weekly, monthly, and yearly reports so you can clearly understand your financial habits and improve your money management.{"\n\n"}

  The app also allows you to set a budget goal .{"\n\n"}

  MyBudget is built to be fast, lightweight, and easy to use, making personal finance tracking accessible for everyone.
</Text>
                
            </View>
    </View>
    )

    
   
}