import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonGolfingIconLight as PersonGolfingIconLightClassic, PersonGolfingIconRegular as PersonGolfingIconRegularClassic, PersonGolfingIconSolid as PersonGolfingIconSolidClassic, PersonGolfingIconThin as PersonGolfingIconThinClassic } from "../static/classic/p.js";
import { PersonGolfingIconDefault as PersonGolfingIconDefaultDuotone, PersonGolfingIconLight as PersonGolfingIconLightDuotone, PersonGolfingIconRegular as PersonGolfingIconRegularDuotone, PersonGolfingIconThin as PersonGolfingIconThinDuotone } from "../static/duotone/p.js";
import { PersonGolfingIconLight as PersonGolfingIconLightSharp, PersonGolfingIconRegular as PersonGolfingIconRegularSharp, PersonGolfingIconSolid as PersonGolfingIconSolidSharp, PersonGolfingIconThin as PersonGolfingIconThinSharp } from "../static/sharp/p.js";
import { PersonGolfingIconLight as PersonGolfingIconLightSharpDuotone, PersonGolfingIconRegular as PersonGolfingIconRegularSharpDuotone, PersonGolfingIconSolid as PersonGolfingIconSolidSharpDuotone, PersonGolfingIconThin as PersonGolfingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonGolfingIconLightClassic,
    "regular": PersonGolfingIconRegularClassic,
    "solid": PersonGolfingIconSolidClassic,
    "thin": PersonGolfingIconThinClassic,
  },
  "duotone": {
    "default": PersonGolfingIconDefaultDuotone,
    "light": PersonGolfingIconLightDuotone,
    "regular": PersonGolfingIconRegularDuotone,
    "thin": PersonGolfingIconThinDuotone,
  },
  "sharp": {
    "light": PersonGolfingIconLightSharp,
    "regular": PersonGolfingIconRegularSharp,
    "solid": PersonGolfingIconSolidSharp,
    "thin": PersonGolfingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonGolfingIconLightSharpDuotone,
    "regular": PersonGolfingIconRegularSharpDuotone,
    "solid": PersonGolfingIconSolidSharpDuotone,
    "thin": PersonGolfingIconThinSharpDuotone,
  },
};

export const PersonGolfingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
