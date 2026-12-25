import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonChalkboardIconLight as PersonChalkboardIconLightClassic, PersonChalkboardIconRegular as PersonChalkboardIconRegularClassic, PersonChalkboardIconSolid as PersonChalkboardIconSolidClassic, PersonChalkboardIconThin as PersonChalkboardIconThinClassic } from "../static/classic/p.js";
import { PersonChalkboardIconDefault as PersonChalkboardIconDefaultDuotone, PersonChalkboardIconLight as PersonChalkboardIconLightDuotone, PersonChalkboardIconRegular as PersonChalkboardIconRegularDuotone, PersonChalkboardIconThin as PersonChalkboardIconThinDuotone } from "../static/duotone/p.js";
import { PersonChalkboardIconLight as PersonChalkboardIconLightSharp, PersonChalkboardIconRegular as PersonChalkboardIconRegularSharp, PersonChalkboardIconSolid as PersonChalkboardIconSolidSharp, PersonChalkboardIconThin as PersonChalkboardIconThinSharp } from "../static/sharp/p.js";
import { PersonChalkboardIconLight as PersonChalkboardIconLightSharpDuotone, PersonChalkboardIconRegular as PersonChalkboardIconRegularSharpDuotone, PersonChalkboardIconSolid as PersonChalkboardIconSolidSharpDuotone, PersonChalkboardIconThin as PersonChalkboardIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonChalkboardIconLightClassic,
    "regular": PersonChalkboardIconRegularClassic,
    "solid": PersonChalkboardIconSolidClassic,
    "thin": PersonChalkboardIconThinClassic,
  },
  "duotone": {
    "default": PersonChalkboardIconDefaultDuotone,
    "light": PersonChalkboardIconLightDuotone,
    "regular": PersonChalkboardIconRegularDuotone,
    "thin": PersonChalkboardIconThinDuotone,
  },
  "sharp": {
    "light": PersonChalkboardIconLightSharp,
    "regular": PersonChalkboardIconRegularSharp,
    "solid": PersonChalkboardIconSolidSharp,
    "thin": PersonChalkboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonChalkboardIconLightSharpDuotone,
    "regular": PersonChalkboardIconRegularSharpDuotone,
    "solid": PersonChalkboardIconSolidSharpDuotone,
    "thin": PersonChalkboardIconThinSharpDuotone,
  },
};

export const PersonChalkboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
