import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NotesIconLight as NotesIconLightClassic, NotesIconRegular as NotesIconRegularClassic, NotesIconSolid as NotesIconSolidClassic, NotesIconThin as NotesIconThinClassic } from "../static/classic/n.js";
import { NotesIconDefault as NotesIconDefaultDuotone, NotesIconLight as NotesIconLightDuotone, NotesIconRegular as NotesIconRegularDuotone, NotesIconThin as NotesIconThinDuotone } from "../static/duotone/n.js";
import { NotesIconLight as NotesIconLightSharp, NotesIconRegular as NotesIconRegularSharp, NotesIconSolid as NotesIconSolidSharp, NotesIconThin as NotesIconThinSharp } from "../static/sharp/n.js";
import { NotesIconLight as NotesIconLightSharpDuotone, NotesIconRegular as NotesIconRegularSharpDuotone, NotesIconSolid as NotesIconSolidSharpDuotone, NotesIconThin as NotesIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NotesIconLightClassic,
    "regular": NotesIconRegularClassic,
    "solid": NotesIconSolidClassic,
    "thin": NotesIconThinClassic,
  },
  "duotone": {
    "default": NotesIconDefaultDuotone,
    "light": NotesIconLightDuotone,
    "regular": NotesIconRegularDuotone,
    "thin": NotesIconThinDuotone,
  },
  "sharp": {
    "light": NotesIconLightSharp,
    "regular": NotesIconRegularSharp,
    "solid": NotesIconSolidSharp,
    "thin": NotesIconThinSharp,
  },
  "sharp-duotone": {
    "light": NotesIconLightSharpDuotone,
    "regular": NotesIconRegularSharpDuotone,
    "solid": NotesIconSolidSharpDuotone,
    "thin": NotesIconThinSharpDuotone,
  },
};

export const NotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
