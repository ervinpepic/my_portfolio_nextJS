import { authOptions } from "@/app/auth/authOptions";
import { firestoreDB } from "@/app/firebase/config";
import {
  collection,
  deleteDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { getServerSession } from "next-auth";
import { NextResponse, type NextRequest } from "next/server";

export async function DELETE(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json(
      { message: "You need to be authenticated with a Google account." },
      { status: 401 }
    );
  }

  try {
    const { pathname } = new URL(request.url);
    const pathParts = pathname.split("/").filter(Boolean);
    const rawSchoolName = pathParts[pathParts.length - 2];
    const rawTitle = pathParts[pathParts.length - 1];

    if (!rawSchoolName || !rawTitle) {
      return NextResponse.json(
        { message: "The 'schoolName' or 'title' parameter is missing from the URL." },
        { status: 400 }
      );
    }

    const schoolName = decodeURIComponent(rawSchoolName);
    const title = decodeURIComponent(rawTitle);

    const certificateQuery = query(
      collection(firestoreDB, "certificates"),
      where("schoolName", "==", schoolName),
      where("title", "==", title)
    );

    const certificateSnapshot = await getDocs(certificateQuery);

    if (!certificateSnapshot.empty) {
      await deleteDoc(certificateSnapshot.docs[0].ref);

      return NextResponse.json(
        { message: "Certificate deleted successfully" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "Certificate not found" },
      { status: 404 }
    );
  } catch (error) {
    console.error("Error during certificate deletion:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}