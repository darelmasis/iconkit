import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonRunningIconLight as PersonRunningIconLightClassic, PersonRunningIconRegular as PersonRunningIconRegularClassic, PersonRunningIconSolid as PersonRunningIconSolidClassic, PersonRunningIconThin as PersonRunningIconThinClassic } from "../static/classic/p.js";
import { PersonRunningIconDefault as PersonRunningIconDefaultDuotone, PersonRunningIconLight as PersonRunningIconLightDuotone, PersonRunningIconRegular as PersonRunningIconRegularDuotone, PersonRunningIconThin as PersonRunningIconThinDuotone } from "../static/duotone/p.js";
import { PersonRunningIconLight as PersonRunningIconLightSharp, PersonRunningIconRegular as PersonRunningIconRegularSharp, PersonRunningIconSolid as PersonRunningIconSolidSharp, PersonRunningIconThin as PersonRunningIconThinSharp } from "../static/sharp/p.js";
import { PersonRunningIconLight as PersonRunningIconLightSharpDuotone, PersonRunningIconRegular as PersonRunningIconRegularSharpDuotone, PersonRunningIconSolid as PersonRunningIconSolidSharpDuotone, PersonRunningIconThin as PersonRunningIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonRunningIconLightClassic,
    "regular": PersonRunningIconRegularClassic,
    "solid": PersonRunningIconSolidClassic,
    "thin": PersonRunningIconThinClassic,
  },
  "duotone": {
    "default": PersonRunningIconDefaultDuotone,
    "light": PersonRunningIconLightDuotone,
    "regular": PersonRunningIconRegularDuotone,
    "thin": PersonRunningIconThinDuotone,
  },
  "sharp": {
    "light": PersonRunningIconLightSharp,
    "regular": PersonRunningIconRegularSharp,
    "solid": PersonRunningIconSolidSharp,
    "thin": PersonRunningIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonRunningIconLightSharpDuotone,
    "regular": PersonRunningIconRegularSharpDuotone,
    "solid": PersonRunningIconSolidSharpDuotone,
    "thin": PersonRunningIconThinSharpDuotone,
  },
};

export const PersonRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
