import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Text "mo:core/Text";

actor {
  type ConsultationRequest = {
    name : Text;
    email : Text;
    company : Text;
    message : Text;
    timestamp : Int;
  };

  module ConsultationRequest {
    public func compare(a : ConsultationRequest, b : ConsultationRequest) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type Testimonial = {
    author : Text;
    role : Text;
    company : Text;
    quote : Text;
  };

  module Testimonial {
    public func compare(a : Testimonial, b : Testimonial) : Order.Order {
      switch (Text.compare(a.author, b.author)) {
        case (#equal) { Text.compare(a.company, b.company) };
        case (order) { order };
      };
    };
  };

  var consultationIdCounter = 0;
  var testimonialIdCounter = 0;

  let consultationRequests = Map.empty<Int, ConsultationRequest>();
  let testimonials = Map.empty<Int, Testimonial>();

  // Submit a new consultation request
  public shared ({ caller }) func submitConsultation(name : Text, email : Text, company : Text, message : Text) : async Bool {
    let newRequest : ConsultationRequest = {
      name;
      email;
      company;
      message;
      timestamp = Time.now();
    };
    consultationRequests.add(consultationIdCounter, newRequest);
    consultationIdCounter += 1;
    true;
  };

  // List all consultation requests (admin view)
  public query ({ caller }) func listConsultations() : async [ConsultationRequest] {
    consultationRequests.values().toArray().sort();
  };

  // Add new testimonial
  public shared ({ caller }) func addTestimonial(author : Text, role : Text, company : Text, quote : Text) : async Bool {
    let newTestimonial : Testimonial = {
      author;
      role;
      company;
      quote;
    };
    testimonials.add(testimonialIdCounter, newTestimonial);
    testimonialIdCounter += 1;
    true;
  };

  // List all testimonials
  public query ({ caller }) func listTestimonials() : async [Testimonial] {
    testimonials.values().toArray().sort();
  };
};
