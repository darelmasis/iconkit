import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MalaysianRinggitSignIconLight as MalaysianRinggitSignIconLightClassic, MalaysianRinggitSignIconRegular as MalaysianRinggitSignIconRegularClassic, MalaysianRinggitSignIconSolid as MalaysianRinggitSignIconSolidClassic, MalaysianRinggitSignIconThin as MalaysianRinggitSignIconThinClassic } from "../static/classic/m.js";
import { MalaysianRinggitSignIconDefault as MalaysianRinggitSignIconDefaultDuotone, MalaysianRinggitSignIconLight as MalaysianRinggitSignIconLightDuotone, MalaysianRinggitSignIconRegular as MalaysianRinggitSignIconRegularDuotone, MalaysianRinggitSignIconThin as MalaysianRinggitSignIconThinDuotone } from "../static/duotone/m.js";
import { MalaysianRinggitSignIconLight as MalaysianRinggitSignIconLightSharp, MalaysianRinggitSignIconRegular as MalaysianRinggitSignIconRegularSharp, MalaysianRinggitSignIconSolid as MalaysianRinggitSignIconSolidSharp, MalaysianRinggitSignIconThin as MalaysianRinggitSignIconThinSharp } from "../static/sharp/m.js";
import { MalaysianRinggitSignIconLight as MalaysianRinggitSignIconLightSharpDuotone, MalaysianRinggitSignIconRegular as MalaysianRinggitSignIconRegularSharpDuotone, MalaysianRinggitSignIconSolid as MalaysianRinggitSignIconSolidSharpDuotone, MalaysianRinggitSignIconThin as MalaysianRinggitSignIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MalaysianRinggitSignIconLightClassic,
    "regular": MalaysianRinggitSignIconRegularClassic,
    "solid": MalaysianRinggitSignIconSolidClassic,
    "thin": MalaysianRinggitSignIconThinClassic,
  },
  "duotone": {
    "default": MalaysianRinggitSignIconDefaultDuotone,
    "light": MalaysianRinggitSignIconLightDuotone,
    "regular": MalaysianRinggitSignIconRegularDuotone,
    "thin": MalaysianRinggitSignIconThinDuotone,
  },
  "sharp": {
    "light": MalaysianRinggitSignIconLightSharp,
    "regular": MalaysianRinggitSignIconRegularSharp,
    "solid": MalaysianRinggitSignIconSolidSharp,
    "thin": MalaysianRinggitSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": MalaysianRinggitSignIconLightSharpDuotone,
    "regular": MalaysianRinggitSignIconRegularSharpDuotone,
    "solid": MalaysianRinggitSignIconSolidSharpDuotone,
    "thin": MalaysianRinggitSignIconThinSharpDuotone,
  },
};

export const MalaysianRinggitSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
