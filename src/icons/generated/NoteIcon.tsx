import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NoteIconLight as NoteIconLightClassic, NoteIconRegular as NoteIconRegularClassic, NoteIconSolid as NoteIconSolidClassic, NoteIconThin as NoteIconThinClassic } from "../static/classic/n.js";
import { NoteIconDefault as NoteIconDefaultDuotone, NoteIconLight as NoteIconLightDuotone, NoteIconRegular as NoteIconRegularDuotone, NoteIconThin as NoteIconThinDuotone } from "../static/duotone/n.js";
import { NoteIconLight as NoteIconLightSharp, NoteIconRegular as NoteIconRegularSharp, NoteIconSolid as NoteIconSolidSharp, NoteIconThin as NoteIconThinSharp } from "../static/sharp/n.js";
import { NoteIconLight as NoteIconLightSharpDuotone, NoteIconRegular as NoteIconRegularSharpDuotone, NoteIconSolid as NoteIconSolidSharpDuotone, NoteIconThin as NoteIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NoteIconLightClassic,
    "regular": NoteIconRegularClassic,
    "solid": NoteIconSolidClassic,
    "thin": NoteIconThinClassic,
  },
  "duotone": {
    "default": NoteIconDefaultDuotone,
    "light": NoteIconLightDuotone,
    "regular": NoteIconRegularDuotone,
    "thin": NoteIconThinDuotone,
  },
  "sharp": {
    "light": NoteIconLightSharp,
    "regular": NoteIconRegularSharp,
    "solid": NoteIconSolidSharp,
    "thin": NoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": NoteIconLightSharpDuotone,
    "regular": NoteIconRegularSharpDuotone,
    "solid": NoteIconSolidSharpDuotone,
    "thin": NoteIconThinSharpDuotone,
  },
};

export const NoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
