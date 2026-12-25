import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonToDoorIconLight as PersonToDoorIconLightClassic, PersonToDoorIconRegular as PersonToDoorIconRegularClassic, PersonToDoorIconSolid as PersonToDoorIconSolidClassic, PersonToDoorIconThin as PersonToDoorIconThinClassic } from "../static/classic/p.js";
import { PersonToDoorIconDefault as PersonToDoorIconDefaultDuotone, PersonToDoorIconLight as PersonToDoorIconLightDuotone, PersonToDoorIconRegular as PersonToDoorIconRegularDuotone, PersonToDoorIconThin as PersonToDoorIconThinDuotone } from "../static/duotone/p.js";
import { PersonToDoorIconLight as PersonToDoorIconLightSharp, PersonToDoorIconRegular as PersonToDoorIconRegularSharp, PersonToDoorIconSolid as PersonToDoorIconSolidSharp, PersonToDoorIconThin as PersonToDoorIconThinSharp } from "../static/sharp/p.js";
import { PersonToDoorIconLight as PersonToDoorIconLightSharpDuotone, PersonToDoorIconRegular as PersonToDoorIconRegularSharpDuotone, PersonToDoorIconSolid as PersonToDoorIconSolidSharpDuotone, PersonToDoorIconThin as PersonToDoorIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonToDoorIconLightClassic,
    "regular": PersonToDoorIconRegularClassic,
    "solid": PersonToDoorIconSolidClassic,
    "thin": PersonToDoorIconThinClassic,
  },
  "duotone": {
    "default": PersonToDoorIconDefaultDuotone,
    "light": PersonToDoorIconLightDuotone,
    "regular": PersonToDoorIconRegularDuotone,
    "thin": PersonToDoorIconThinDuotone,
  },
  "sharp": {
    "light": PersonToDoorIconLightSharp,
    "regular": PersonToDoorIconRegularSharp,
    "solid": PersonToDoorIconSolidSharp,
    "thin": PersonToDoorIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonToDoorIconLightSharpDuotone,
    "regular": PersonToDoorIconRegularSharpDuotone,
    "solid": PersonToDoorIconSolidSharpDuotone,
    "thin": PersonToDoorIconThinSharpDuotone,
  },
};

export const PersonToDoorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
