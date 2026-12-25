import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCaneIconLight as PersonCaneIconLightClassic, PersonCaneIconRegular as PersonCaneIconRegularClassic, PersonCaneIconSolid as PersonCaneIconSolidClassic, PersonCaneIconThin as PersonCaneIconThinClassic } from "../static/classic/p.js";
import { PersonCaneIconDefault as PersonCaneIconDefaultDuotone, PersonCaneIconLight as PersonCaneIconLightDuotone, PersonCaneIconRegular as PersonCaneIconRegularDuotone, PersonCaneIconThin as PersonCaneIconThinDuotone } from "../static/duotone/p.js";
import { PersonCaneIconLight as PersonCaneIconLightSharp, PersonCaneIconRegular as PersonCaneIconRegularSharp, PersonCaneIconSolid as PersonCaneIconSolidSharp, PersonCaneIconThin as PersonCaneIconThinSharp } from "../static/sharp/p.js";
import { PersonCaneIconLight as PersonCaneIconLightSharpDuotone, PersonCaneIconRegular as PersonCaneIconRegularSharpDuotone, PersonCaneIconSolid as PersonCaneIconSolidSharpDuotone, PersonCaneIconThin as PersonCaneIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCaneIconLightClassic,
    "regular": PersonCaneIconRegularClassic,
    "solid": PersonCaneIconSolidClassic,
    "thin": PersonCaneIconThinClassic,
  },
  "duotone": {
    "default": PersonCaneIconDefaultDuotone,
    "light": PersonCaneIconLightDuotone,
    "regular": PersonCaneIconRegularDuotone,
    "thin": PersonCaneIconThinDuotone,
  },
  "sharp": {
    "light": PersonCaneIconLightSharp,
    "regular": PersonCaneIconRegularSharp,
    "solid": PersonCaneIconSolidSharp,
    "thin": PersonCaneIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCaneIconLightSharpDuotone,
    "regular": PersonCaneIconRegularSharpDuotone,
    "solid": PersonCaneIconSolidSharpDuotone,
    "thin": PersonCaneIconThinSharpDuotone,
  },
};

export const PersonCaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
