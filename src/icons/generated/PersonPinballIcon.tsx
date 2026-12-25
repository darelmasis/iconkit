import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonPinballIconLight as PersonPinballIconLightClassic, PersonPinballIconRegular as PersonPinballIconRegularClassic, PersonPinballIconSolid as PersonPinballIconSolidClassic, PersonPinballIconThin as PersonPinballIconThinClassic } from "../static/classic/p.js";
import { PersonPinballIconDefault as PersonPinballIconDefaultDuotone, PersonPinballIconLight as PersonPinballIconLightDuotone, PersonPinballIconRegular as PersonPinballIconRegularDuotone, PersonPinballIconThin as PersonPinballIconThinDuotone } from "../static/duotone/p.js";
import { PersonPinballIconLight as PersonPinballIconLightSharp, PersonPinballIconRegular as PersonPinballIconRegularSharp, PersonPinballIconSolid as PersonPinballIconSolidSharp, PersonPinballIconThin as PersonPinballIconThinSharp } from "../static/sharp/p.js";
import { PersonPinballIconLight as PersonPinballIconLightSharpDuotone, PersonPinballIconRegular as PersonPinballIconRegularSharpDuotone, PersonPinballIconSolid as PersonPinballIconSolidSharpDuotone, PersonPinballIconThin as PersonPinballIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonPinballIconLightClassic,
    "regular": PersonPinballIconRegularClassic,
    "solid": PersonPinballIconSolidClassic,
    "thin": PersonPinballIconThinClassic,
  },
  "duotone": {
    "default": PersonPinballIconDefaultDuotone,
    "light": PersonPinballIconLightDuotone,
    "regular": PersonPinballIconRegularDuotone,
    "thin": PersonPinballIconThinDuotone,
  },
  "sharp": {
    "light": PersonPinballIconLightSharp,
    "regular": PersonPinballIconRegularSharp,
    "solid": PersonPinballIconSolidSharp,
    "thin": PersonPinballIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonPinballIconLightSharpDuotone,
    "regular": PersonPinballIconRegularSharpDuotone,
    "solid": PersonPinballIconSolidSharpDuotone,
    "thin": PersonPinballIconThinSharpDuotone,
  },
};

export const PersonPinballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
