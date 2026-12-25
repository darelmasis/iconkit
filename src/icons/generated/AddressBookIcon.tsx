import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AddressBookIconLight as AddressBookIconLightClassic, AddressBookIconRegular as AddressBookIconRegularClassic, AddressBookIconSolid as AddressBookIconSolidClassic, AddressBookIconThin as AddressBookIconThinClassic } from "../static/classic/a.js";
import { AddressBookIconDefault as AddressBookIconDefaultDuotone, AddressBookIconLight as AddressBookIconLightDuotone, AddressBookIconRegular as AddressBookIconRegularDuotone, AddressBookIconThin as AddressBookIconThinDuotone } from "../static/duotone/a.js";
import { AddressBookIconLight as AddressBookIconLightSharp, AddressBookIconRegular as AddressBookIconRegularSharp, AddressBookIconSolid as AddressBookIconSolidSharp, AddressBookIconThin as AddressBookIconThinSharp } from "../static/sharp/a.js";
import { AddressBookIconLight as AddressBookIconLightSharpDuotone, AddressBookIconRegular as AddressBookIconRegularSharpDuotone, AddressBookIconSolid as AddressBookIconSolidSharpDuotone, AddressBookIconThin as AddressBookIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AddressBookIconLightClassic,
    "regular": AddressBookIconRegularClassic,
    "solid": AddressBookIconSolidClassic,
    "thin": AddressBookIconThinClassic,
  },
  "duotone": {
    "default": AddressBookIconDefaultDuotone,
    "light": AddressBookIconLightDuotone,
    "regular": AddressBookIconRegularDuotone,
    "thin": AddressBookIconThinDuotone,
  },
  "sharp": {
    "light": AddressBookIconLightSharp,
    "regular": AddressBookIconRegularSharp,
    "solid": AddressBookIconSolidSharp,
    "thin": AddressBookIconThinSharp,
  },
  "sharp-duotone": {
    "light": AddressBookIconLightSharpDuotone,
    "regular": AddressBookIconRegularSharpDuotone,
    "solid": AddressBookIconSolidSharpDuotone,
    "thin": AddressBookIconThinSharpDuotone,
  },
};

export const AddressBookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
