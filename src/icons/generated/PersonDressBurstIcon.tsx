import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonDressBurstIconLight as PersonDressBurstIconLightClassic, PersonDressBurstIconRegular as PersonDressBurstIconRegularClassic, PersonDressBurstIconSolid as PersonDressBurstIconSolidClassic, PersonDressBurstIconThin as PersonDressBurstIconThinClassic } from "../static/classic/p.js";
import { PersonDressBurstIconDefault as PersonDressBurstIconDefaultDuotone, PersonDressBurstIconLight as PersonDressBurstIconLightDuotone, PersonDressBurstIconRegular as PersonDressBurstIconRegularDuotone, PersonDressBurstIconThin as PersonDressBurstIconThinDuotone } from "../static/duotone/p.js";
import { PersonDressBurstIconLight as PersonDressBurstIconLightSharp, PersonDressBurstIconRegular as PersonDressBurstIconRegularSharp, PersonDressBurstIconSolid as PersonDressBurstIconSolidSharp, PersonDressBurstIconThin as PersonDressBurstIconThinSharp } from "../static/sharp/p.js";
import { PersonDressBurstIconLight as PersonDressBurstIconLightSharpDuotone, PersonDressBurstIconRegular as PersonDressBurstIconRegularSharpDuotone, PersonDressBurstIconSolid as PersonDressBurstIconSolidSharpDuotone, PersonDressBurstIconThin as PersonDressBurstIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonDressBurstIconLightClassic,
    "regular": PersonDressBurstIconRegularClassic,
    "solid": PersonDressBurstIconSolidClassic,
    "thin": PersonDressBurstIconThinClassic,
  },
  "duotone": {
    "default": PersonDressBurstIconDefaultDuotone,
    "light": PersonDressBurstIconLightDuotone,
    "regular": PersonDressBurstIconRegularDuotone,
    "thin": PersonDressBurstIconThinDuotone,
  },
  "sharp": {
    "light": PersonDressBurstIconLightSharp,
    "regular": PersonDressBurstIconRegularSharp,
    "solid": PersonDressBurstIconSolidSharp,
    "thin": PersonDressBurstIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonDressBurstIconLightSharpDuotone,
    "regular": PersonDressBurstIconRegularSharpDuotone,
    "solid": PersonDressBurstIconSolidSharpDuotone,
    "thin": PersonDressBurstIconThinSharpDuotone,
  },
};

export const PersonDressBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
